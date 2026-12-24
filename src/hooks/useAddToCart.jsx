import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { useCart } from '../context/cart';
import { splitName } from '../utils/format';

// Agrega al carrito sin pasarse del stock y avisa qué pasó. Devuelve cuántas unidades entraron.
export const useAddToCart = () => {
  const { addToCart, getItemQuantity } = useCart();

  return (product, qty) => {
    const { title } = splitName(product.name);
    const added = Math.min(qty, product.stock - getItemQuantity(product.id));

    if (added <= 0) {
      toast.error(`Ya tenés en el carrito todo el stock de ${title}`, { id: product.id });
      return 0;
    }

    addToCart(product, added);
    toast.success(
      (t) => (
        <span className="toast-body">
          <span>Agregaste {added > 1 ? `${added} × ${title}` : title}</span>
          <Link to="/cart" onClick={() => toast.dismiss(t.id)}>Ver carrito</Link>
        </span>
      ),
      { id: product.id }
    );
    return added;
  };
};
