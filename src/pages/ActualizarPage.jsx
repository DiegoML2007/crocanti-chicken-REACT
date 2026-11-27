import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { obtenerPedidosLocales, actualizarPedidoRecojo } from '../api/pedidosApi';

export default function ActualizarPage() {
  const [params] = useSearchParams();
  const idPedido = params.get('id');
  const navigate = useNavigate();

  const [nombreCliente, setNombreCliente] = useState('');
  const [productos, setProductos] = useState('');
  const [horaRecojo, setHoraRecojo] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!idPedido) {
      navigate('/consulta');
      return;
    }
    const pedidos = obtenerPedidosLocales();
    const encontrado = pedidos.find((p) => String(p.id) === String(idPedido));
    if (!encontrado) {
      navigate('/consulta');
      return;
    }
    const estado = (encontrado.estado || 'registrado').toLowerCase();
    if (estado !== 'registrado' && estado !== 'pendiente') {
      setError('Este pedido ya se encuentra en preparación o finalizado y no puede modificarse.');
      return;
    }
    setNombreCliente(encontrado.nombre_cliente || encontrado.cliente || '');
    setProductos(encontrado.productos || '');
    setHoraRecojo(encontrado.hora_recojo || '');
  }, [idPedido, navigate]);

  const manejarGuardar = (e) => {
    e.preventDefault();
    if (nombreCliente.trim().length < 3 || productos.trim().length < 2 || !horaRecojo) {
      return setError('Completa todos los campos antes de guardar.');
    }
    actualizarPedidoRecojo(idPedido, {
      nombre_cliente: nombreCliente,
      productos,
      hora_recojo: horaRecojo,
    });
    navigate('/consulta');
  };

  return (
    <main className="contenedor">
      <section className="pedido-card">
        <h2>Modificar Mi Pedido #{idPedido}</h2>
        <p style={{ marginTop: '0.4rem' }}>
          Solo puedes modificar el pedido si aún se encuentra en estado <strong>registrado</strong>.
        </p>

        {error && <div className="alerta-error">{error}</div>}

        <form onSubmit={manejarGuardar} className="pedido-form">
          <div>
            <label htmlFor="nombre_cliente">Nombre de quien recoge:</label>
            <input
              id="nombre_cliente"
              type="text"
              value={nombreCliente}
              onChange={(e) => setNombreCliente(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="productos">Productos / Combos:</label>
            <textarea
              id="productos"
              rows="4"
              value={productos}
              onChange={(e) => setProductos(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="hora_recojo">Hora estimada de recojo:</label>
            <input
              id="hora_recojo"
              type="time"
              value={horaRecojo}
              onChange={(e) => setHoraRecojo(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-enviar">Guardar Cambios</button>
          <Link to="/consulta" style={{ textAlign: 'center', color: '#6b7280', fontWeight: 600 }}>
            Cancelar y Volver
          </Link>
        </form>
      </section>
    </main>
  );
}