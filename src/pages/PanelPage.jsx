import { useState, useEffect } from 'react';
import {
  obtenerPedidosLocales,
  cambiarEstadoPedido,
  guardarPedidosLocales,
} from '../api/pedidosApi';

const ESTADOS = [
  'pendiente',
  'registrado',
  'en preparacion',
  'listo para recojo',
  'entregado',
  'pagado',
  'cancelado',
];

export default function PanelPage({ puedeVerPanel }) {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    setPedidos(obtenerPedidosLocales());
  }, []);

  if (!puedeVerPanel) {
    return (
      <main className="contenedor">
        <div className="alerta-error">
          Acceso restringido: el Panel de Administración es solo para administradores y empleados en turno.
        </div>
      </main>
    );
  }

  const actualizarEstado = (id, nuevoEstado) => {
    cambiarEstadoPedido(id, nuevoEstado);
    setPedidos(obtenerPedidosLocales());
  };

  const eliminarPedido = (id) => {
    const filtrados = pedidos.filter((p) => String(p.id) !== String(id));
    guardarPedidosLocales(filtrados);
    setPedidos(filtrados);
  };

  return (
    <main className="contenedor">
      <h2>Gestión General de Pedidos (Panel Admin)</h2>
      <p style={{ marginTop: '0.35rem', marginBottom: '1.2rem' }}>
        Administra y cambia el estado de los pedidos recepcionados:
      </p>

      {pedidos.length === 0 ? (
        <div className="pedido-card">
          <p>No hay pedidos registrados todavía.</p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto', background: '#fff', borderRadius: '12px', padding: '1rem', border: '1px solid #f3e5dc' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e5e7eb', textAlign: 'left' }}>
                <th style={{ padding: '0.65rem' }}>Código</th>
                <th style={{ padding: '0.65rem' }}>Cliente</th>
                <th style={{ padding: '0.65rem' }}>Productos</th>
                <th style={{ padding: '0.65rem' }}>Hora</th>
                <th style={{ padding: '0.65rem' }}>Estado</th>
                <th style={{ padding: '0.65rem' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.65rem' }}><strong>#{p.id}</strong></td>
                  <td style={{ padding: '0.65rem' }}>{p.nombre_cliente || p.cliente}</td>
                  <td style={{ padding: '0.65rem' }}>{p.productos}</td>
                  <td style={{ padding: '0.65rem' }}>{p.hora_recojo}</td>
                  <td style={{ padding: '0.65rem', textTransform: 'uppercase', fontWeight: 700 }}>
                    {p.estado}
                  </td>
                  <td style={{ padding: '0.65rem', display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                    <select
                      value={p.estado || 'registrado'}
                      onChange={(e) => actualizarEstado(p.id, e.target.value)}
                      style={{ padding: '0.35rem', borderRadius: '6px' }}
                    >
                      {ESTADOS.map((est) => (
                        <option key={est} value={est}>
                          {est}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => eliminarPedido(p.id)}
                      style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '0.4rem 0.65rem', borderRadius: '6px', cursor: 'pointer' }}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}