import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage({ onLogin, onRegister }) {
  const [loginCorreo, setLoginCorreo] = useState('');
  const [loginPass, setLoginPass] = useState('');

  const [regNombre, setRegNombre] = useState('');
  const [regCorreo, setRegCorreo] = useState('');
  const [regPass, setRegPass] = useState('');

  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setMensaje('');
    if (!loginCorreo.trim() || loginPass.length < 4) {
      return setMensaje('Ingresa un correo válido y contraseña de al menos 4 caracteres.');
    }
    const res = onLogin({ correo: loginCorreo.trim(), clave: loginPass });
    if (res?.error) {
      return setMensaje(res.error);
    }
    navigate('/consulta');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setMensaje('');
    if (regNombre.trim().length < 2) {
      return setMensaje('Ingresa tu nombre completo.');
    }
    if (!regCorreo.trim() || regPass.length < 4) {
      return setMensaje('Completa un correo válido y contraseña de al menos 4 caracteres.');
    }
    onRegister({ nombre: regNombre, correo: regCorreo, clave: regPass });
    navigate('/pedido');
  };

  return (
    <main className="contenedor contenedor-auth">
      {mensaje && <div className="alerta-error" style={{ width: '100%' }}>{mensaje}</div>}

      <section className="box-auth">
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleLogin} className="pedido-form">
          <div className="campo">
            <label htmlFor="login-correo">Correo electrónico:</label>
            <input
              id="login-correo"
              type="email"
              placeholder="ejemplo@correo.com"
              value={loginCorreo}
              onChange={(e) => setLoginCorreo(e.target.value)}
              required
            />
          </div>
          <div className="campo">
            <label htmlFor="login-pass">Contraseña:</label>
            <input
              id="login-pass"
              type="password"
              placeholder="••••••••"
              value={loginPass}
              onChange={(e) => setLoginPass(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-enviar">Ingresar</button>
        </form>
      </section>

      <section className="box-auth">
        <h2>Crear Cuenta</h2>
        <form onSubmit={handleRegister} className="pedido-form">
          <div className="campo">
            <label htmlFor="reg-nombre">Nombre completo:</label>
            <input
              id="reg-nombre"
              type="text"
              placeholder="Juan Pérez"
              value={regNombre}
              onChange={(e) => setRegNombre(e.target.value)}
              required
            />
          </div>
          <div className="campo">
            <label htmlFor="reg-correo">Correo electrónico:</label>
            <input
              id="reg-correo"
              type="email"
              placeholder="ejemplo@correo.com"
              value={regCorreo}
              onChange={(e) => setRegCorreo(e.target.value)}
              required
            />
          </div>
          <div className="campo">
            <label htmlFor="reg-pass">Contraseña:</label>
            <input
              id="reg-pass"
              type="password"
              placeholder="••••••••"
              value={regPass}
              onChange={(e) => setRegPass(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-secundario">Registrarse</button>
        </form>
      </section>
    </main>
  );
}