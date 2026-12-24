import { useCart } from '../context/cart';
import { useTitle } from '../hooks/useTitle';
import CartView from './CartView';
import EmptyCart from './EmptyCart';

const CartContainer = () => {
  const { cart } = useCart();
  useTitle('Carrito');

  return cart.length ? <CartView /> : <EmptyCart />;
};

export default CartContainer;
