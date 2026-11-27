import { NavLink } from 'react-router-dom';

export default function Navbar({ usuario, puedeVerCaja, puedeVerPanel, onLogout }) {
  return (
    <header className="navbar">
      <div className="logo">
        <svg className="svg-icono-pollo" viewBox="0 0 24 24">
          <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,4Z" />
        </svg>
        <h1>Crocanti Chicken</h1>
      </div>
      <nav className="nav-links">
        <NavLink to="/" end>Menú</NavLink>
        <NavLink to="/nosotros">Nosotros</NavLink>
        <NavLink to="/pedido">Pedido para Recojo</NavLink>
        <NavLink to="/consulta">Mis Pedidos</NavLink>

        {puedeVerCaja && (
          <NavLink to="/caja" className="badge-caja">
            🏪 Módulo Caja
          </NavLink>
        )}

        {puedeVerPanel && (
          <NavLink to="/panel" className="badge-panel">
            ⚙️ Panel Admin
          </NavLink>
        )}

        <NavLink to="/contacto">Contacto</NavLink>

        {usuario ? (
          <>
            <span className="usuario-saludo">Hola, {usuario.nombre}</span>
            <button type="button" className="btn-logout" onClick={onLogout}>
              Cerrar Sesión
            </button>
          </>
        ) : (
          <NavLink to="/login" className="btn-nav">
            Iniciar Sesión
          </NavLink>
        )}
      </nav>
    </header>
  );
}