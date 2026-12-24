import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useTitle } from '../hooks/useTitle';
import { getCategory } from '../utils/categories';
import { splitName } from '../utils/format';
import ItemList from './ItemList';
import Loader from './Loader';
import CatalogError from './CatalogError';
import NotFound from './NotFound';

const SORTS = {
  nombre: { label: 'Nombre', compare: (a, b) => splitName(a.name).title.localeCompare(splitName(b.name).title, 'es') },
  menor: { label: 'Menor precio', compare: (a, b) => a.price - b.price },
  mayor: { label: 'Mayor precio', compare: (a, b) => b.price - a.price },
};

const ItemListContainer = () => {
  const { categoryId } = useParams();
  const { products, status, retry } = useProducts();
  const [sort, setSort] = useState('nombre');
  const category = getCategory(categoryId);

  useTitle(category?.title);

  if (categoryId && !category) return <NotFound />;
  if (status === 'error') return <CatalogError onRetry={retry} />;

  const data = products
    .filter((p) => !category || p.category === category.id)
    .sort(SORTS[sort].compare);

  const Heading = category ? 'h1' : 'h2';

  return (
    <section className="catalog" id="catalogo">
      <div className="catalog-head">
        <div>
          <Heading>{category ? category.title : 'Nuestros cafés'}</Heading>
          {category && <p>{category.description}</p>}
        </div>
        <label className="catalog-sort">
          Ordenar por
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {Object.entries(SORTS).map(([key, { label }]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </label>
      </div>
      {status === 'loading' ? <Loader text="Cargando cafés" /> : <ItemList data={data} />}
    </section>
  );
};

export default ItemListContainer;
