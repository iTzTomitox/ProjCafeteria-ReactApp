import { formatPrice } from '../utils/format';

const OrderCosts = ({ costs }) => (
  <dl className="costs">
    <div><dt>Subtotal</dt><dd>{formatPrice(costs.subtotal)}</dd></div>
    <div><dt>Envío</dt><dd>{formatPrice(costs.shipping)}</dd></div>
    <div><dt>Impuestos</dt><dd>{formatPrice(costs.taxes)}</dd></div>
    <div className="costs-total"><dt>Total</dt><dd>{formatPrice(costs.total)}</dd></div>
  </dl>
);

export default OrderCosts;
