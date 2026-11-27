export default function ProductoCard({ producto, onAgregar }) {
  return (
    <article className="card">
      <img src={producto.imagen} alt={producto.nombre} />
      <h4>{producto.nombre}</h4>
      <p>{producto.descripcion}</p>
      <span className="precio">S/ {Number(producto.precio).toFixed(2)}</span>
      <button type="button" className="btn-agregar" onClick={() => onAgregar(producto)}>
        Agregar al pedido
      </button>
    </article>
  );
}