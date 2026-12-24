import '../assets/css/ItemCount.css';

const ItemCount = ({ value, max, onChange, name }) => (
  <div className="count" role="group" aria-label={`Cantidad de ${name}`}>
    <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Quitar uno">−</button>
    <output aria-live="polite">{value}</output>
    <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Sumar uno">+</button>
  </div>
);

export default ItemCount;
