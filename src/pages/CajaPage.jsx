import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { obtenerPedidosLocales, cambiarEstadoPedido } from '../api/pedidosApi';

export default function CajaPage({ puedeVerCaja }) {
  const [buscarId, setBuscarId] = useState('');
  const [pedido, setPedido] = useState(null);
  const [tipoPago, setTipoPago] = useState('Efectivo');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  if (!puedeVerCaja) {
    return (
      <main className="contenedor">
        <div className="alerta-error">
          Acceso restringido: el Módulo de Caja es solo para cajeros y administradores.
        </div>
      </main>
    );
  }

  const buscarPedido = (e) => {
    e.preventDefault();
    setError('');
    const idLimpio = buscarId.trim();
    if (!idLimpio) {
      return setError('Ingresa un ID o código de pedido.');
    }
    const pedidosLocales = obtenerPedidosLocales();
    const encontrado = pedidosLocales.find(
      (p) => String(p.id) === idLimpio || String(p.codigo) === idLimpio
    );
    setPedido(
      encontrado || {
        id: idLimpio,
        nombre_cliente: 'Cliente Mostrador',
        productos: '1/4 Pollo Crocanti + Papas',
        hora_recojo: '18:30',
        estado: 'registrado',
      }
    );
  };

  const registrarPago = () => {
    if (!pedido) return;
    cambiarEstadoPedido(pedido.id, 'pagado', {
      estado_pago: 'pagado',
      canal_pago: 'caja',
      metodo_pago: tipoPago,
    });
    navigate(`/comprobante?id=${encodeURIComponent(pedido.id)}&metodo=${encodeURIComponent(tipoPago)}`);
  };

  return (
    <main className="contenedor">
      <h2>Ventanilla de Caja — Búsqueda y Cobro de Pedidos</h2>
      {error && <div className="alerta-error">{error}</div>}

      <form onSubmit={buscarPedido} style={{ display: 'flex', gap: '0.75rem', margin: '1.2rem 0', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Ej. 15 o CRC-4821"
          value={buscarId}
          onChange={(e) => setBuscarId(e.target.value)}
          style={{ padding: '0.65rem 0.9rem', borderRadius: '8px', border: '1px solid #d1d5db' }}
        />
        <button type="submit" className="btn-enviar">Buscar Pedido</button>
      </form>

      {pedido && (
        <section className="pedido-card" style={{ maxWidth: '100%', textAlign: 'left' }}>
          <h3>Detalle del Pedido #{pedido.id}</h3>
          <p><strong>Cliente:</strong> {pedido.nombre_cliente}</p>
          <p><strong>Productos:</strong> {pedido.productos}</p>
          <p><strong>Hora Recojo:</strong> {pedido.hora_recojo}</p>
          <p><strong>Estado Actual:</strong> {pedido.estado}</p>

          <div style={{ marginTop: '1.2rem', display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <label htmlFor="tipo-pago"><strong>Método de Cobro:</strong></label>
            <select
              id="tipo-pago"
              value={tipoPago}
              onChange={(e) => setTipoPago(e.target.value)}
              style={{ padding: '0.55rem 0.8rem', borderRadius: '8px', border: '1px solid #d1d5db' }}
            >
              <option value="Efectivo">Efectivo (Ventanilla)</option>
              <option value="Yape">Yape / Plin</option>
              <option value="Tarjeta">Tarjeta de Débito/Crédito</option>
            </select>
            <button type="button" onClick={registrarPago} className="btn-agregar" style={{ background: '#2a9d8f' }}>
              Registrar Pago
            </button>
          </div>
        </section>
      )}
    </main>
  );
}