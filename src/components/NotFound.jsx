import { Link } from 'react-router-dom';
import { useTitle } from '../hooks/useTitle';
import Message from './Message';

const NotFound = () => {
  useTitle('Página no encontrada');

  return (
    <Message title="No encontramos esta página" action={<Link to="/" className="btn btn-dark">Volver al inicio</Link>}>
      La dirección no existe o cambió de lugar.
    </Message>
  );
};

export default NotFound;
