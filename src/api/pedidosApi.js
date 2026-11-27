const CLAVE_PEDIDOS = 'pedidos_crocanti';

export function obtenerPedidosLocales() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_PEDIDOS) || '[]');
  } catch {
    return [];
  }
}

export function guardarPedidosLocales(lista) {
  localStorage.setItem(CLAVE_PEDIDOS, JSON.stringify(lista));
}

export function crearPedidoRecojo({ nombre_cliente, productos, hora_recojo, usuario }) {
  const codigo = `CRC-${Math.floor(1000 + Math.random() * 9000)}`;
  const nuevoPedido = {
    id: codigo,
    codigo,
    nombre_cliente: nombre_cliente.trim(),
    cliente: nombre_cliente.trim(),
    correo_cliente: usuario?.correo || '',
    productos: productos.trim(),
    hora_recojo,
    estado: 'registrado',
    estado_pago: 'pendiente',
    fecha: new Date().toISOString(),
  };

  const actuales = obtenerPedidosLocales();
  guardarPedidosLocales([nuevoPedido, ...actuales]);
  return nuevoPedido;
}

export function actualizarPedidoRecojo(idPedido, { nombre_cliente, productos, hora_recojo }) {
  const actuales = obtenerPedidosLocales();
  const actualizada = actuales.map((item) =>
    String(item.id) === String(idPedido)
      ? {
          ...item,
          nombre_cliente: nombre_cliente.trim(),
          cliente: nombre_cliente.trim(),
          productos: productos.trim(),
          hora_recojo,
        }
      : item
  );
  guardarPedidosLocales(actualizada);
}

export function cambiarEstadoPedido(idPedido, nuevoEstado, extra = {}) {
  const actuales = obtenerPedidosLocales();
  const actualizada = actuales.map((item) =>
    String(item.id) === String(idPedido)
      ? { ...item, estado: nuevoEstado, ...extra }
      : item
  );
  guardarPedidosLocales(actualizada);
}