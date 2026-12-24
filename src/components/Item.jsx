import { Link } from 'react-router-dom';
import { useAddToCart } from '../hooks/useAddToCart';
import { formatPrice, splitName } from '../utils/format';
import ProductImage from './ProductImage';
import '../assets/css/Item.css';

const Item = ({ prod }) => {
  const add = useAddToCart();
  const { id, name, price, img, stock } = prod;
  const { title, detail } = splitName(name);
  const soldOut = stock === 0;

  return (
    <article className="card">
      <div className="card-img">
        <ProductImage src={img} alt="" sizes="(max-width: 600px) 46vw, 300px" loading="lazy" />
      </div>
      <h3 className="card-title">
        <Link to={`/item/${id}`}>{title}</Link>
      </h3>
      <p className="card-detail">{detail}</p>
      <div className="card-buy">
        <span className="card-price">{formatPrice(price)}</span>
        <button
          type="button"
          className="btn btn-small"
          onClick={() => add(prod, 1)}
          disabled={soldOut}
          aria-label={soldOut ? `${title}, agotado` : `Agregar ${title} al carrito`}
        >
          {soldOut ? 'Agotado' : 'Agregar'}
        </button>
      </div>
    </article>
  );
};

export default Item;
