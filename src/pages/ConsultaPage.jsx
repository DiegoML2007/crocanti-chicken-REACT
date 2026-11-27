import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { obtenerPedidosLocales } from '../api/pedidosApi';

export default function ConsultaPage({ usuario }) {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    const lista = obtenerPedidosLocales();
    if (!usuario) {
      setPedidos([]);
      return;
    }
    const filtrados = lista.filter(
      (p) =>
        !p.correo_cliente ||
        p.correo_cliente.toLowerCase() === (usuario.correo || '').toLowerCase() ||
        p.nombre_cliente?.toLowerCase() === (usuario.nombre || '').toLowerCase()
    );
    setPedidos(filtrados.length > 0 ? filtrados : lista);
  }, [usuario]);

  if (!usuario) {
    return (
      <main className="contenedor">
        <div className="alerta-error">
          Debes iniciar sesión para consultar tus pedidos registrados.
        </div>
      </main>
    );
  }

  return (
    <main className="contenedor">
      <h2>Mis Pedidos Registrados</h2>
      <p style={{ marginTop: '0.35rem' }}>
        Consulta el estado de tus pedidos en tiempo real:
      </p>

      {pedidos.length === 0 ? (
        <div className="pedido-card" style={{ marginTop: '1.5rem' }}>
          <p>Aún no has realizado ningún pedido en Crocanti Chicken.</p>
        </div>
      ) : (
        <div className="grid-promos" style={{ marginTop: '1.5rem' }}>
          {pedidos.map((p) => {
            const id = p.id || p.codigo;
            const estado = (p.estado || 'registrado').toLowerCase();
            const esEditable = estado === 'registrado' || estado === 'pendiente';

            return (
              <article key={id} className="card" style={{ borderLeft: '5px solid #d32f2f' }}>
                <h3>Pedido #{id}</h3>
                <p><strong>Cliente:</strong> {p.nombre_cliente || p.cliente}</p>
                <p><strong>Productos:</strong> {p.productos}</p>
                <p><strong>Hora estimada:</strong> {p.hora_recojo}</p>
                <p>
                  <strong>Estado:</strong>{' '}
                  <span style={{ fontWeight: 700, textTransform: 'uppercase' }}>
                    {estado}
                  </span>
                </p>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                  {esEditable ? (
                    <Link
                      to={`/actualizar?id=${encodeURIComponent(id)}`}
                      className="btn-agregar"
                      style={{ textDecoration: 'none', textAlign: 'center', flex: 1 }}
                    >
                      ✏️ Editar
                    </Link>
                  ) : (
                    <small style={{ color: '#6b7280' }}>
                      🍗 Este pedido ya está en preparación o finalizado.
                    </small>
                  )}

                  {estado !== 'pagado' && (
                    <Link
                      to={`/pago?id=${encodeURIComponent(id)}`}
                      className="btn-agregar"
                      style={{
                        textDecoration: 'none',
                        textAlign: 'center',
                        flex: 1,
                        background: '#2a9d8f',
                      }}
                    >
                      💳 Pagar
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}