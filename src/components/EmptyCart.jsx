import { Link } from 'react-router-dom';
import Message from './Message';

const EmptyCart = () => (
  <Message title="Tu carrito está vacío" action={<Link to="/" className="btn btn-dark">Elegir un café</Link>}>
    Sumá un café y lo vas a ver acá.
  </Message>
);

export default EmptyCart;
