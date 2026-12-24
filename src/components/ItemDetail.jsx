import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAddToCart } from '../hooks/useAddToCart';
import { useTitle } from '../hooks/useTitle';
import { useCart } from '../context/cart';
import { getCategory } from '../utils/categories';
import { formatPrice, splitName } from '../utils/format';
import ItemCount from './ItemCount';
import ProductImage from './ProductImage';
import '../assets/css/ItemDetail.css';

const getStockStatus = (stock) => {
  if (stock === 0) return { label: 'Agotado', className: 'out' };
  if (stock < 10) return { label: `Quedan ${stock}`, className: 'low' };
  return { label: 'En stock', className: 'ok' };
};

const ItemDetail = ({ product }) => {
  const { name, descripcion, price, stock, img, category } = product;
  const [qty, setQty] = useState(1);
  const add = useAddToCart();
  const { getItemQuantity } = useCart();
  const inCart = getItemQuantity(product.id);
  const { title, detail } = splitName(name);
  const stockStatus = getStockStatus(stock);
  const categoryInfo = getCategory(category);

  useTitle(title);

  const handleAdd = () => {
    if (add(product, qty)) setQty(1);
  };

  return (
    <section className="detail">
      <div className="detail-img">
        <ProductImage src={img} alt={name} sizes="(max-width: 760px) 92vw, 620px" fetchPriority="high" />
      </div>

      <div className="detail-info">
        {categoryInfo && (
          <Link to={`/category/${category}`} className="detail-category">{categoryInfo.title}</Link>
        )}
        <h1>{title}</h1>
        {detail && <p className="detail-alias">{detail}</p>}
        <p className="detail-description">{descripcion}</p>

        <div className="detail-price">
          <strong>{formatPrice(price)}</strong>
          <span className={`detail-stock ${stockStatus.className}`}>{stockStatus.label}</span>
        </div>

        <div className="detail-actions">
          {stock > 0 && <ItemCount value={qty} max={stock} onChange={setQty} name={title} />}
          <button type="button" className="btn btn-dark" onClick={handleAdd} disabled={stock === 0}>
            {stock === 0 ? 'Agotado' : 'Agregar al carrito'}
          </button>
        </div>

        {inCart > 0 && (
          <p className="detail-in-cart">
            Tenés {inCart} en el carrito. <Link to="/cart">Ver carrito</Link>
          </p>
        )}
      </div>
    </section>
  );
};

export default ItemDetail;
