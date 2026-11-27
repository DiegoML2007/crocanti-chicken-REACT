// src/pages/NosotrosPage.jsx
export default function NosotrosPage() {
  return (
    <main className="contenedor">
      <section className="pedido-card" style={{ maxWidth: '820px' }}>
        <h2>Sobre Crocanti Chicken Perú</h2>
        <p style={{ marginTop: '0.75rem', lineHeight: 1.5 }}>
          Somos una cadena peruana de comida rápida especializada en brindar el pollo frito y a la brasa
          más crocante del mercado, elaborado con insumos 100% locales y la mejor receta secreta de la casa.
        </p>
        <div className="grid-promos" style={{ marginTop: '1.5rem' }}>
          <div className="card">
            <h3>Misión</h3>
            <p>
              Ofrecer la mejor experiencia gastronómica rápida, combinando crocantes sabores únicos con una
              atención ágil, eficiente y moderna.
            </p>
          </div>
          <div className="card">
            <h3>Visión</h3>
            <p>
              Ser la cadena líder en pedidos express y comida rápida del país, destacándonos por la innovación
              digital en la atención al cliente.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}