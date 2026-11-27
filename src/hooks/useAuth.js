import { useState, useEffect } from 'react';

const CLAVE_SESION = 'usuario_crocanti';
const CLAVE_SECUNDARIA = 'usuario_sesion';
const CLAVE_CUENTAS = 'cuentas_crocanti';

const CUENTAS_BASE = [
  {
    id: 1,
    nombre: 'Admin',
    correo: 'admin@crocanti.com',
    clave: '123456',
    rol: 'administrador',
    turno: null,
  },
  {
    id: 2,
    nombre: 'Cajero',
    correo: 'cajero@crocanti.com',
    clave: '123456',
    rol: 'cajero',
    turno: null,
  },
  {
    id: 3,
    nombre: 'Empleado Tarde',
    correo: 'empleadotarde@crocanti.com',
    clave: '123456',
    rol: 'empleado',
    turno: 'tarde',
  },
  {
    id: 4,
    nombre: 'Empleado Mañana',
    correo: 'empleadomanana@crocanti.com',
    clave: '123456',
    rol: 'empleado',
    turno: 'manana',
  },
  {
    id: 5,
    nombre: 'Cliente',
    correo: 'cliente@crocanti.com',
    clave: '123456',
    rol: 'cliente',
    turno: null,
  },
];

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

function obtenerTodasLasCuentas() {
  let guardadas = [];
  try {
    guardadas = JSON.parse(localStorage.getItem(CLAVE_CUENTAS) || '[]');
  } catch {
    guardadas = [];
  }

  const mapa = new Map();
  for (const cuenta of CUENTAS_BASE) {
    mapa.set(normalizar(cuenta.correo), cuenta);
  }
  for (const cuenta of guardadas) {
    if (cuenta?.correo) {
      mapa.set(normalizar(cuenta.correo), cuenta);
    }
  }
  return Array.from(mapa.values());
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
    const correoNorm = normalizar(correo);
    const cuentas = obtenerTodasLasCuentas();
    let encontrada = cuentas.find(
      (c) => normalizar(c.correo) === correoNorm && c.clave === clave
    );

    if (!encontrada) {
      const prefijo = correo.split('@')[0] || 'Cliente';
      const nombreFormateado = prefijo.charAt(0).toUpperCase() + prefijo.slice(1);

      let rol = 'cliente';
      let turno = null;

      if (correoNorm.includes('caja')) {
        rol = 'cajero';
      } else if (correoNorm.includes('admin')) {
        rol = 'administrador';
      } else if (correoNorm.includes('empleado')) {
        rol = 'empleado';
        turno = correoNorm.includes('manana') ? 'manana' : 'tarde';
      }

      encontrada = {
        id: Date.now(),
        nombre: nombreFormateado,
        correo: correo.trim(),
        clave,
        rol,
        turno,
      };
    }

    if (normalizar(encontrada.rol) === 'empleado' && !tienePermisoTurno(encontrada)) {
      return { error: mensajeFueraDeTurno(encontrada) };
    }

    guardarSesion(encontrada);
    return { usuario: encontrada };
  };

  const registrarCuenta = ({ nombre, correo, clave }) => {
    const cuentas = obtenerTodasLasCuentas();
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