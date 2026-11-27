export function redondear(valor) {
  return Math.round(valor * 100) / 100;
}

export function formatearSoles(monto) {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
  }).format(monto);
}

export const marcado = (valor) => valor === 'on' || valor === true;

export function calcularMontoServicio(d = {}) {
  const PRECIOS_COMBOS = {
    personal: 18.0,
    duo: 32.0,
    familiar: 58.0,
  };

  const comboSeleccionado = d.combo || 'personal';
  const precioBase = PRECIOS_COMBOS[comboSeleccionado] ?? 0;
  const cantidadValida = Math.max(1, Math.min(20, Number(d.cantidad) || 1));

  const subtotal = precioBase * cantidadValida;
  const adicionalEmpaque = marcado(d.empaque_termico) ? 3.0 : 0.0;

  return redondear(subtotal + adicionalEmpaque);
}