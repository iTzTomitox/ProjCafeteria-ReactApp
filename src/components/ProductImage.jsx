import { useState } from 'react';

const ProductImage = ({ src, alt, ...rest }) => {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <div className="product-placeholder" role="img" aria-label={alt || undefined} aria-hidden={!alt}>
        <img src="/logo.png" alt="" />
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailedSrc(src)} {...rest} />;
};

export default ProductImage;
