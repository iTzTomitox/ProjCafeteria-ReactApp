// `id` es el valor del campo `category` en Firestore y el que va en la URL.
export const CATEGORIES = [
  {
    id: 'Granos',
    label: 'Granos',
    title: 'Café en granos',
    description: 'Cafés de origen en grano entero, para moler en casa justo antes de preparar.',
  },
  {
    id: 'Molido',
    label: 'Molido',
    title: 'Café molido',
    description: 'Blends de la casa listos para la moka, la prensa o el filtro.',
  },
  {
    id: 'Capsula',
    label: 'Cápsulas',
    title: 'Café en cápsulas',
    description: 'De intensidad 4 a 13, para tener un espresso o un lungo en un minuto.',
  },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
