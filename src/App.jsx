import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import Navbar from './components/Navbar';
import MenuPage from './pages/MenuPage';
import PedidoPage from './pages/PedidoPage';
import LoginPage from './pages/LoginPage';
import NosotrosPage from './pages/NosotrosPage';
import ContactoPage from './pages/ContactoPage';
import ConsultaPage from './pages/ConsultaPage';
import ActualizarPage from './pages/ActualizarPage';
import PagoPage from './pages/PagoPage';
import ComprobantePage from './pages/ComprobantePage';
import CajaPage from './pages/CajaPage';
import PanelPage from './pages/PanelPage';

export default function App() {
  const {
    usuario,
    iniciarSesion,
    registrarCuenta,
    cerrarSesion,
    puedeVerCaja,
    puedeVerPanel,
  } = useAuth();

  return (
    <BrowserRouter>
      <Navbar
        usuario={usuario}
        puedeVerCaja={puedeVerCaja}
        puedeVerPanel={puedeVerPanel}
        onLogout={cerrarSesion}
      />
      <Routes>
        <Route path="/" element={<MenuPage />} />
        <Route path="/nosotros" element={<NosotrosPage />} />
        <Route path="/contacto" element={<ContactoPage />} />
        <Route
          path="/pedido"
          element={usuario ? <PedidoPage usuario={usuario} /> : <Navigate to="/login" />}
        />
        <Route path="/consulta" element={<ConsultaPage usuario={usuario} />} />
        <Route path="/actualizar" element={<ActualizarPage />} />
        <Route path="/pago" element={<PagoPage />} />
        <Route path="/comprobante" element={<ComprobantePage />} />
        <Route path="/caja" element={<CajaPage puedeVerCaja={puedeVerCaja} />} />
        <Route path="/panel" element={<PanelPage puedeVerPanel={puedeVerPanel} />} />
        <Route
          path="/login"
          element={<LoginPage onLogin={iniciarSesion} onRegister={registrarCuenta} />}
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <footer className="footer">
        &copy; 2026 Crocanti Chicken Perú. Todos los derechos reservados.
      </footer>
    </BrowserRouter>
  );
}