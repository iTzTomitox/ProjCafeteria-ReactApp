// Única fuente de los costos: el carrito, el checkout y la orden muestran el mismo total.
// Los precios de los productos ya tienen los impuestos incluidos.
export const SHIPPING_COST = 2500; // pesos argentinos

export const getOrderCosts = (subtotal) => ({
  subtotal,
  shipping: SHIPPING_COST,
  total: subtotal + SHIPPING_COST,
});
