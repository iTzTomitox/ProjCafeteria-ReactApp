import { Link } from 'react-router-dom';
import { GiCoffeePot } from 'react-icons/gi';
import { PiCoffeeFill, PiDropFill, PiPintGlassFill } from 'react-icons/pi';
import { useProducts } from '../hooks/useProducts';
import { formatPrice, splitName } from '../utils/format';
import ProductImage from './ProductImage';
import '../assets/css/BrewGuide.css';

// Cada recomendación sale de la descripción del propio producto.
const METHODS = [
  { icon: <GiCoffeePot aria-hidden="true" />, method: 'Moka', product: 'Blend Despertar', why: 'La molienda fina está pensada para la moka.' },
  { icon: <PiPintGlassFill aria-hidden="true" />, method: 'Prensa francesa', product: 'Blend Atardecer', why: 'Molienda gruesa para una extracción lenta.' },
  { icon: <PiCoffeeFill aria-hidden="true" />, method: 'Espresso', product: 'Brasil Cerrado', why: 'Da una crema rica y persistente.' },
  { icon: <PiDropFill aria-hidden="true" />, method: 'Filtro', product: 'Etiopía Yirgacheffe', why: 'Ligero y aromático, con acidez cítrica.' },
];

const BrewGuide = () => {
  const { products } = useProducts();
  const picks = METHODS
    .map((m) => ({ ...m, item: products.find((p) => p.name.startsWith(m.product)) }))
    .filter((m) => m.item);

  if (!picks.length) return null;

  return (
    <section className="guide">
      <div className="guide-inner">
        <h2>¿Con qué lo preparás?</h2>
        <ul>
          {picks.map(({ icon, method, why, item }) => (
            <li key={method}>
              <Link to={`/item/${item.id}`}>
                <h3>{icon}{method}</h3>
                <p>{why}</p>
                <div className="guide-pick">
                  <ProductImage src={item.img} alt="" sizes="104px" loading="lazy" />
                  <span><strong>{splitName(item.name).title}</strong>{formatPrice(item.price)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BrewGuide;
