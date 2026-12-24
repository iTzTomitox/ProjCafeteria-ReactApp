import '../assets/css/Item.css';

const Loader = ({ text }) => (
  <div role="status">
    <p className="visually-hidden">{text}</p>
    <div className="card-grid" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="card-skeleton"><div /><span /><span /></div>
      ))}
    </div>
  </div>
);

export default Loader;
