import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PRODUCTOS_CROCANTI } from '../api/productosData';
import ProductoCard from '../components/ProductoCard';

const CATEGORIAS = [
  'Todas',
  'Combos Personales',
  'Combos Familiares',
  'Complementos & Bebidas',
];

export default function MenuPage() {
  const [productos, setProductos] = useState([]);
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas');
  const navigate = useNavigate();

  useEffect(() => {
    setProductos(PRODUCTOS_CROCANTI);
  }, []);

  const productosFiltrados =
    categoriaFiltro === 'Todas'
      ? productos
      : productos.filter((item) => item.categoria === categoriaFiltro);

  const manejarAgregar = (producto) => {
    localStorage.setItem(
      'combo_seleccionado',
      `${producto.nombre} - S/ ${Number(producto.precio).toFixed(2)}`
    );
    navigate('/pedido');
  };

  return (
    <main className="contenedor">
      <h2>Nuestro Menú Crocanti</h2>

      <div className="filtros">
        {CATEGORIAS.map((cat) => (
          <button
            key={cat}
            type="button"
            className={categoriaFiltro === cat ? 'activo' : ''}
            onClick={() => setCategoriaFiltro(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-promos">
        {productosFiltrados.map((producto) => (
          <ProductoCard
            key={producto.id}
            producto={producto}
            onAgregar={manejarAgregar}
          />
        ))}
      </div>
    </main>
  );
}