import { useState, useEffect } from 'react';

const CLAVE_SESION = 'usuario_crocanti';
const CLAVE_SECUNDARIA = 'usuario_sesion';
const CLAVE_CUENTAS = 'cuentas_crocanti';

export function obtenerTurnoActual() {
  const ahora = new Date();
  const horaDecimal = ahora.getHours() + ahora.getMinutes() / 60;

  if (horaDecimal >= 6 && horaDecimal < 13) return 'manana';
  if (horaDecimal >= 13 && horaDecimal < 24) return 'tarde';
  return null;
}

function normalizar(valor) {
  return (valor || '')
    .toString()
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function esAdmin(usuario) {
  const rol = normalizar(usuario?.rol);
  return rol === 'administrador' || rol === 'admin';
}

export function tienePermisoTurno(usuario) {
  if (!usuario) return false;
  if (esAdmin(usuario)) return true;

  const rol = normalizar(usuario.rol);
  if (rol === 'empleado') {
    const turnoActual = obtenerTurnoActual();
    const turnoUsuario = normalizar(usuario.turno);
    return Boolean(turnoActual && turnoUsuario && turnoUsuario === turnoActual);
  }
  return true;
}

export function mensajeFueraDeTurno(usuario) {
  const turnoTexto = usuario?.turno ? `turno ${usuario.turno}` : 'tu turno asignado';
  return `Acceso denegado: tu cuenta es del ${turnoTexto} y no corresponde al horario actual.`;
}

export function useAuth() {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const raw =
      localStorage.getItem(CLAVE_SESION) || localStorage.getItem(CLAVE_SECUNDARIA);
    if (raw) {
      try {
        setUsuario(JSON.parse(raw));
      } catch {
        localStorage.removeItem(CLAVE_SESION);
        localStorage.removeItem(CLAVE_SECUNDARIA);
      }
    }
  }, []);

  const guardarSesion = (datos) => {
    localStorage.setItem(CLAVE_SESION, JSON.stringify(datos));
    localStorage.setItem(CLAVE_SECUNDARIA, JSON.stringify(datos));
    setUsuario(datos);
  };

  const iniciarSesion = ({ correo, clave }) => {
    const cuentas = JSON.parse(localStorage.getItem(CLAVE_CUENTAS) || '[]');
    const encontrada = cuentas.find(
      (c) => normalizar(c.correo) === normalizar(correo) && c.clave === clave
    );

    if (encontrada) {
      if (normalizar(encontrada.rol) === 'empleado' && !tienePermisoTurno(encontrada)) {
        return { error: mensajeFueraDeTurno(encontrada) };
      }
      guardarSesion(encontrada);
      return { usuario: encontrada };
    }

    const correoNorm = normalizar(correo);
    const prefijo = correo.split('@')[0] || 'Cliente';
    const nombreFormateado = prefijo.charAt(0).toUpperCase() + prefijo.slice(1);
    const rol = correoNorm.includes('caja')
      ? 'cajero'
      : correoNorm.includes('admin')
      ? 'administrador'
      : 'cliente';

    const nuevaSesion = {
      id: Date.now(),
      nombre: nombreFormateado,
      correo: correo.trim(),
      rol,
      turno: rol === 'empleado' ? obtenerTurnoActual() || 'manana' : null,
    };
    guardarSesion(nuevaSesion);
    return { usuario: nuevaSesion };
  };

  const registrarCuenta = ({ nombre, correo, clave }) => {
    const cuentas = JSON.parse(localStorage.getItem(CLAVE_CUENTAS) || '[]');
    const nueva = {
      id: Date.now(),
      nombre: nombre.trim(),
      correo: correo.trim(),
      clave,
      rol: 'cliente',
      turno: null,
    };
    cuentas.push(nueva);
    localStorage.setItem(CLAVE_CUENTAS, JSON.stringify(cuentas));
    guardarSesion(nueva);
    return { usuario: nueva };
  };

  const cerrarSesion = () => {
    localStorage.removeItem(CLAVE_SESION);
    localStorage.removeItem(CLAVE_SECUNDARIA);
    localStorage.removeItem('carrito_crocanti');
    setUsuario(null);
  };

  const rol = normalizar(usuario?.rol);
  const puedeVerCaja = ['cajero', 'administrador', 'admin'].includes(rol);
  const puedeVerPanel =
    ['administrador', 'admin', 'empleado'].includes(rol) && tienePermisoTurno(usuario);

  return {
    usuario,
    iniciarSesion,
    registrarCuenta,
    cerrarSesion,
    puedeVerCaja,
    puedeVerPanel,
  };
}