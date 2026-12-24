const pesos = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
});

export const formatPrice = (value) => pesos.format(value);

// Los nombres vienen como `Origen: "Apodo"` o `Cápsula "Apodo" (Detalle)`.
// Se separan para poder darles jerarquía; si no coinciden, se muestra el nombre entero.
export const splitName = (name = '') => {
  const capsule = name.match(/^Cápsula\s+"(.+)"\s*\((.+)\)$/);
  if (capsule) return { title: capsule[1], detail: capsule[2] };

  const origin = name.match(/^(.+?):\s*"(.+)"$/);
  if (origin) return { title: origin[1], detail: origin[2] };

  return { title: name, detail: '' };
};
