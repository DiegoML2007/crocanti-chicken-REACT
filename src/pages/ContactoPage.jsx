// src/pages/ContactoPage.jsx
export default function ContactoPage() {
  return (
    <main className="contenedor">
      <section className="seccion-contacto">
        <h2>Contáctanos y Locales</h2>
        <p style={{ marginTop: '0.5rem' }}>
          ¿Tienes dudas, sugerencias o deseas consultar un evento grande?
        </p>
        <div style={{ marginTop: '1.2rem', display: 'grid', gap: '0.75rem' }}>
          <p><strong>📍 Local Principal:</strong> Av. Javier Prado Este 1234, Lima</p>
          <p><strong>📞 Teléfono:</strong> (01) 555-0192</p>
          <p><strong>✉️ Correo:</strong> contacto@crocantichicken.pe</p>
          <p><strong>⏰ Horario de Atención:</strong> Lunes a Domingo de 11:00 am a 10:30 pm</p>
        </div>
      </section>
    </main>
  );
}