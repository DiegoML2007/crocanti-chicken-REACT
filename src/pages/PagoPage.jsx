import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { cambiarEstadoPedido } from '../api/pedidosApi';
import {
  validarLuhn,
  detectarMarcaTarjeta,
  validarVencimiento,
  validarCVV,
  validarCelularPE,
} from '../api/validaciones';

export default function PagoPage() {
  const [params] = useSearchParams();
  const idPedido = params.get('id') || 'CRC-1000';
  const navigate = useNavigate();

  const [metodo, setMetodo] = useState('billetera');
  const [proveedor, setProveedor] = useState('Yape');
  const [celular, setCelular] = useState('');
  const [codigoAprobacion, setCodigoAprobacion] = useState('');

  const [numeroTarjeta, setNumeroTarjeta] = useState('');
  const [mesVenc, setMesVenc] = useState('');
  const [anioVenc, setAnioVenc] = useState('');
  const [cvv, setCvv] = useState('');
  const [error, setError] = useState('');

  const procesarPago = (e) => {
    e.preventDefault();
    setError('');

    if (metodo === 'billetera') {
      if (!validarCelularPE(celular)) {
        return setError('El celular debe tener 9 dígitos y empezar con 9.');
      }
      if (!codigoAprobacion.trim()) {
        return setError('Ingresa el código de operación o aprobación.');
      }
    } else {
      if (!validarLuhn(numeroTarjeta)) {
        return setError('Número de tarjeta inválido.');
      }
      if (!validarVencimiento(Number(mesVenc), Number(anioVenc))) {
        return setError('Fecha de vencimiento inválida o tarjeta vencida.');
      }
      if (!validarCVV(cvv)) {
        return setError('El CVV debe tener 3 o 4 dígitos.');
      }
    }

    const codOp = `PAG-${Date.now().toString().slice(-6)}`;
    const metodoEtiqueta =
      metodo === 'billetera'
        ? `${proveedor} (${celular})`
        : `${detectarMarcaTarjeta(numeroTarjeta)} (•••• ${numeroTarjeta.slice(-4)})`;

    cambiarEstadoPedido(idPedido, 'pagado', {
      estado_pago: 'pagado',
      metodo_pago: metodoEtiqueta,
      codigo_operacion: codOp,
    });

    navigate(`/comprobante?id=${encodeURIComponent(idPedido)}&metodo=${encodeURIComponent(metodoEtiqueta)}`);
  };

  return (
    <main className="contenedor">
      <section className="pedido-card">
        <h2>Pasarela de Pago Digital</h2>
        <p style={{ marginTop: '0.35rem' }}>Pedido <strong>#{idPedido}</strong></p>

        {error && <div className="alerta-error">{error}</div>}

        <form onSubmit={procesarPago} className="pedido-form">
          <div>
            <label htmlFor="metodo">Método de Pago:</label>
            <select
              id="metodo"
              value={metodo}
              onChange={(e) => setMetodo(e.target.value)}
            >
              <option value="billetera">Billetera Digital (Yape / Plin)</option>
              <option value="tarjeta">Tarjeta Débito / Crédito</option>
            </select>
          </div>

          {metodo === 'billetera' ? (
            <>
              <div>
                <label htmlFor="proveedor">Proveedor:</label>
                <select
                  id="proveedor"
                  value={proveedor}
                  onChange={(e) => setProveedor(e.target.value)}
                >
                  <option value="Yape">Yape</option>
                  <option value="Plin">Plin</option>
                </select>
              </div>
              <div>
                <label htmlFor="celular">Celular (9 dígitos):</label>
                <input
                  id="celular"
                  type="text"
                  placeholder="987654321"
                  value={celular}
                  onChange={(e) => setCelular(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="codigo_aprobacion">Número de Operación / Aprobación:</label>
                <input
                  id="codigo_aprobacion"
                  type="text"
                  placeholder="Ej. 984512"
                  value={codigoAprobacion}
                  onChange={(e) => setCodigoAprobacion(e.target.value)}
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label htmlFor="numero_tarjeta">Número de Tarjeta:</label>
                <input
                  id="numero_tarjeta"
                  type="text"
                  placeholder="4532..."
                  value={numeroTarjeta}
                  onChange={(e) => setNumeroTarjeta(e.target.value)}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.6rem' }}>
                <input
                  type="number"
                  placeholder="Mes (1-12)"
                  value={mesVenc}
                  onChange={(e) => setMesVenc(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Año (2026)"
                  value={anioVenc}
                  onChange={(e) => setAnioVenc(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="CVV"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                />
              </div>
            </>
          )}

          <button type="submit" className="btn-enviar">Confirmar Pago</button>
        </form>
      </section>
    </main>
  );
}