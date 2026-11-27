import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { crearPedidoRecojo } from '../api/pedidosApi';

export default function PedidoPage({ usuario }) {
  const [nombreCliente, setNombreCliente] = useState('');
  const [productos, setProductos] = useState('');
  const [horaRecojo, setHoraRecojo] = useState('');
  const [error, setError] = useState('');
  const [confirmado, setConfirmado] = useState(null);

  useEffect(() => {
    if (usuario?.nombre) {
      setNombreCliente(usuario.nombre);
    }
    const comboGuardado = localStorage.getItem('combo_seleccionado');
    if (comboGuardado) {
      setProductos(comboGuardado);
      localStorage.removeItem('combo_seleccionado');
    }
  }, [usuario]);

  const manejarSubmit = (e) => {
    e.preventDefault();
    setError('');
    setConfirmado(null);

    if (nombreCliente.trim().length < 3) {
      return setError('Ingresa el nombre de quien recoge (mínimo 3 caracteres).');
    }
    if (productos.trim().length < 3) {
      return setError('Selecciona o escribe al menos un producto o combo.');
    }
    if (!horaRecojo) {
      return setError('Selecciona una hora estimada de recojo.');
    }
    if (horaRecojo < '11:00' || horaRecojo > '22:30') {
      return setError('La hora de recojo debe estar entre las 11:00 y las 22:30.');
    }

    const pedidoCreado = crearPedidoRecojo({
      nombre_cliente: nombreCliente,
      productos,
      hora_recojo: horaRecojo,
      usuario,
    });

    setConfirmado(pedidoCreado);
  };

  return (
    <main className="contenedor">
      <section className="pedido-card">
        <h2>Formulario: Pedido para Recojo</h2>
        <p style={{ marginTop: '0.4rem' }}>
          Cliente activo: <strong>{usuario?.nombre || 'Cliente'}</strong>
        </p>

        {error && <div className="alerta-error">{error}</div>}

        <form onSubmit={manejarSubmit} className="pedido-form">
          <div>
            <label htmlFor="nombre_cliente">Nombre de quien recoge</label>
            <input
              id="nombre_cliente"
              type="text"
              placeholder="Ej. Diego Mendoza"
              value={nombreCliente}
              onChange={(e) => setNombreCliente(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="productos">Productos / Combos seleccionados</label>
            <textarea
              id="productos"
              rows="4"
              placeholder="Selecciona productos en el menú o escríbelos aquí"
              value={productos}
              onChange={(e) => setProductos(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="hora_recojo">Hora estimada de recojo</label>
            <input
              id="hora_recojo"
              type="time"
              value={horaRecojo}
              onChange={(e) => setHoraRecojo(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-enviar">
            Confirmar Pedido
          </button>
        </form>

        {confirmado && (
          <div className="mensaje-exito">
            <strong>✔ ¡Pedido registrado con éxito!</strong>
            <p style={{ marginTop: '0.5rem' }}>Tu código de seguimiento asignado es:</p>
            <div className="codigo-box">{confirmado.codigo}</div>
            <small>Presenta este código en caja al momento de recoger tu pedido.</small>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                to="/consulta"
                style={{ backgroundColor: '#003049', color: '#fff', padding: '8px 14px', borderRadius: '6px', textDecoration: 'none', fontWeight: 700 }}
              >
                Ver Mis Pedidos
              </Link>
              <Link
                to={`/pago?id=${encodeURIComponent(confirmado.id)}`}
                style={{ backgroundColor: '#2a9d8f', color: '#fff', padding: '8px 14px', borderRadius: '6px', textDecoration: 'none', fontWeight: 700 }}
              >
                Ir a Pagar
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}