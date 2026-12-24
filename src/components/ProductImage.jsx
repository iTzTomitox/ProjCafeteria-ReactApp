import { useState } from 'react';
import { getLightImage } from '../utils/images';

// Prueba la copia liviana, después la foto original y por último muestra el logo.
const ProductImage = ({ src, alt, sizes, ...rest }) => {
  const [failed, setFailed] = useState([]);
  const light = getLightImage(src);
  const options = [light && { ...light, sizes }, src && { src }].filter(Boolean);
  const image = options.find((option) => !failed.includes(option.src));

  if (!image) {
    return (
      <div className="product-placeholder" role="img" aria-label={alt || undefined} aria-hidden={!alt}>
        <img src="/logo.png" alt="" />
      </div>
    );
  }

  return (
    <img
      key={image.src}
      {...rest}
      {...image}
      alt={alt}
      onError={() => setFailed((prev) => [...prev, image.src])}
    />
  );
};

export default ProductImage;
