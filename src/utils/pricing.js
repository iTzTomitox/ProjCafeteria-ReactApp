// Única fuente de los costos: el carrito, el checkout y la orden muestran el mismo total.
export const SHIPPING_COST = 2500; // pesos argentinos
export const TAX_RATE = 0.08;

export const getOrderCosts = (subtotal) => {
  const taxes = Math.round(subtotal * TAX_RATE);
  return { subtotal, shipping: SHIPPING_COST, taxes, total: subtotal + SHIPPING_COST + taxes };
};
