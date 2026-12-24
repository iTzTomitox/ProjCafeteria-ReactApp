import { Link, useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ItemDetail from './ItemDetail';
import ItemList from './ItemList';
import Loader from './Loader';
import Message from './Message';
import CatalogError from './CatalogError';

const ItemDetailContainer = () => {
  const { id } = useParams();
  const { products, status, retry } = useProducts();

  if (status === 'loading') return <section className="catalog"><Loader text="Cargando café" /></section>;
  if (status === 'error') return <CatalogError onRetry={retry} />;

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Message title="Este café no existe" action={<Link to="/" className="btn btn-dark">Ver todos los cafés</Link>}>
        Puede que lo hayamos sacado de la carta.
      </Message>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== id)
    .slice(0, 4);

  return (
    <>
      <ItemDetail key={id} product={product} />
      {related.length > 0 && (
        <section className="catalog">
          <div className="catalog-head"><h2>También te puede gustar</h2></div>
          <ItemList data={related} />
        </section>
      )}
    </>
  );
};

export default ItemDetailContainer;
