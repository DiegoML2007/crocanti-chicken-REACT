import { Link, useSearchParams } from 'react-router-dom';
import { obtenerPedidosLocales } from '../api/pedidosApi';

export default function ComprobantePage() {
  const [params] = useSearchParams();
  const idPedido = params.get('id') || '--';
  const metodo = params.get('metodo') || 'Efectivo';
  const pedidosLocales = obtenerPedidosLocales();
  const detalle = pedidosLocales.find((p) => String(p.id) === String(idPedido));

  return (
    <main className="contenedor">
      <div
        style={{
          maxWidth: '420px',
          margin: '1rem auto',
          padding: '1.5rem',
          border: '1px dashed #111827',
          borderRadius: '10px',
          background: '#fff',
          fontFamily: 'monospace',
        }}
      >
        <h2 style={{ textAlign: 'center', fontSize: '1.2rem' }}>CROCANTI CHICKEN PERÚ</h2>
        <p style={{ textAlign: 'center', marginTop: '0.35rem' }}>
          RUC: 20601234567<br />Ticket de Pago Digital
        </p>
        <hr style={{ margin: '0.9rem 0' }} />
        <p><strong>N° Pedido:</strong> #{idPedido}</p>
        <p><strong>Cliente:</strong> {detalle?.nombre_cliente || 'Cliente'}</p>
        <p><strong>Detalle:</strong> {detalle?.productos || 'Pedido para recojo'}</p>
        <p><strong>Método de Pago:</strong> {metodo}</p>
        <p><strong>Estado:</strong> PAGADO</p>
        <hr style={{ margin: '0.9rem 0' }} />
        <p style={{ textAlign: 'center' }}>¡Gracias por tu preferencia!</p>

        <div style={{ textAlign: 'center', marginTop: '1.3rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }} className="no-print">
          <button type="button" onClick={() => window.print()} className="btn-agregar">
            🖨 Imprimir / Guardar PDF
          </button>
          <Link to="/" style={{ color: '#bf360c', fontWeight: 700 }}>
            Volver al Menú Principal
          </Link>
        </div>
      </div>
    </main>
  );
}