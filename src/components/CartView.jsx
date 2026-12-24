import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCart } from '../context/cart';
import { formatPrice, splitName } from '../utils/format';
import { getOrderCosts } from '../utils/pricing';
import ItemCount from './ItemCount';
import OrderCosts from './OrderCosts';
import ProductImage from './ProductImage';
import '../assets/css/CartView.css';

const CartView = () => {
  const { cart, clearCart, removeFromCart, getCartTotal, updateQuantity } = useCart();

  const handleRemove = (id, title) => {
    removeFromCart(id);
    toast.success(`Sacamos ${title} del carrito`);
  };

  const handleClear = () => {
    clearCart();
    toast.success('Vaciamos el carrito');
  };

  return (
    <section className="cart">
      <h1>Tu carrito</h1>
      <div className="cart-layout">
        <div>
          <ul className="cart-items">
            {cart.map((item) => {
              const { title, detail } = splitName(item.name);
              return (
                <li key={item.id} className="cart-item">
                  <ProductImage src={item.img} alt="" sizes="104px" />
                  <div className="cart-item-name">
                    <h2><Link to={`/item/${item.id}`}>{title}</Link></h2>
                    <p>{detail}</p>
                    <p>{formatPrice(item.price)} c/u</p>
                  </div>
                  <ItemCount
                    value={item.quantity}
                    max={item.stock}
                    onChange={(qty) => updateQuantity(item.id, qty)}
                    name={title}
                  />
                  <strong className="cart-item-total">{formatPrice(item.price * item.quantity)}</strong>
                  <button
                    type="button"
                    className="link-button"
                    onClick={() => handleRemove(item.id, title)}
                    aria-label={`Eliminar ${title}`}
                  >
                    Eliminar
                  </button>
                </li>
              );
            })}
          </ul>
          <button type="button" className="link-button" onClick={handleClear}>Vaciar carrito</button>
        </div>

        <aside className="summary">
          <h2>Resumen</h2>
          <OrderCosts costs={getOrderCosts(getCartTotal())} />
          <Link to="/checkout" className="btn btn-dark btn-block">Continuar con la compra</Link>
          <Link to="/" className="summary-link">Seguir mirando cafés</Link>
        </aside>
      </div>
    </section>
  );
};

export default CartView;
