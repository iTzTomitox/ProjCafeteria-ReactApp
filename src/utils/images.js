// Las fotos de Firestore apuntan a PNG pesados en postimg (`i.postimg.cc/<clave>/archivo.png`).
// En public/productos hay una copia liviana de cada una: `<clave>-400.webp` y `<clave>-800.webp`.
export const getLightImage = (url = '') => {
  const key = url.match(/^https:\/\/i\.postimg\.cc\/(\w+)\//)?.[1];
  if (!key) return null;

  const path = `/productos/${key}`;
  return { src: `${path}-800.webp`, srcSet: `${path}-400.webp 400w, ${path}-800.webp 800w` };
};
