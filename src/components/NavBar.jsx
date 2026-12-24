import { Link, NavLink } from 'react-router-dom';
import { IoCartOutline } from 'react-icons/io5';
import { CATEGORIES } from '../utils/categories';
import { useCart } from '../context/cart';
import '../assets/css/NavBar.css';

const NavBar = () => {
  const { getCartQuantity } = useCart();
  const quantity = getCartQuantity();

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="nav-brand" aria-label="Café Don Ramón, inicio">
          <img src="/logo.png" alt="" width="56" height="56" />
          <span>Don Ramón</span>
        </Link>

        <nav className="nav-links" aria-label="Categorías">
          <NavLink to="/" end>Todos</NavLink>
          {CATEGORIES.map(({ id, label }) => (
            <NavLink key={id} to={`/category/${id}`}>{label}</NavLink>
          ))}
        </nav>

        <NavLink
          to="/cart"
          className="nav-cart"
          aria-label={`Carrito, ${quantity} ${quantity === 1 ? 'producto' : 'productos'}`}
        >
          <IoCartOutline aria-hidden="true" />
          <span className="nav-cart-label">Carrito</span>
          {quantity > 0 && <span key={quantity} className="nav-cart-count">{quantity}</span>}
        </NavLink>
      </div>
    </header>
  );
};

export default NavBar;
