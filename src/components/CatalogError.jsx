import Message from './Message';

const CatalogError = ({ onRetry }) => (
  <Message
    title="No pudimos cargar los cafés"
    action={<button type="button" className="btn btn-dark" onClick={onRetry}>Reintentar</button>}
  >
    Revisá tu conexión y probá de nuevo.
  </Message>
);

export default CatalogError;
