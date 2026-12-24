import { Link } from 'react-router-dom';
import { CATEGORIES } from '../utils/categories';
import '../assets/css/Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <p className="footer-brand">Café Don Ramón</p>
      <nav aria-label="Pie de página">
        {CATEGORIES.map(({ id, title }) => (
          <Link key={id} to={`/category/${id}`}>{title}</Link>
        ))}
        <Link to="/cart">Carrito</Link>
      </nav>
    </div>
  </footer>
);

export default Footer;
