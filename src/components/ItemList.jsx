import Item from './Item';
import '../assets/css/Item.css';

const ItemList = ({ data }) => (
  <div className="card-grid">
    {data.map((prod) => <Item key={prod.id} prod={prod} />)}
  </div>
);

export default ItemList;
