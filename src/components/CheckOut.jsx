import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../service/firebase';
import { useCart } from '../context/cart';
import { useTitle } from '../hooks/useTitle';
import { formatPrice, splitName } from '../utils/format';
import { getOrderCosts } from '../utils/pricing';
import EmptyCart from './EmptyCart';
import Message from './Message';
import OrderCosts from './OrderCosts';
import ProductImage from './ProductImage';
import '../assets/css/CheckOut.css';

const FIELDS = [
  {
    legend: 'Tus datos',
    fields: [
      { name: 'nombre', label: 'Nombre y apellido', autoComplete: 'name', wide: true, rules: { required: 'Escribí tu nombre y apellido', minLength: { value: 3, message: 'Usá al menos 3 letras' } } },
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', rules: { required: 'Escribí tu email', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Revisá el email, tiene que ser como nombre@correo.com' } } },
      { name: 'telefono', label: 'Teléfono', type: 'tel', autoComplete: 'tel', rules: { required: 'Escribí tu teléfono' } },
    ],
  },
  {
    legend: 'Dirección de envío',
    fields: [
      { name: 'direccion', label: 'Calle y número', autoComplete: 'address-line1', wide: true, rules: { required: 'Escribí la calle y el número', minLength: { value: 5, message: 'Falta la calle o el número' } } },
      { name: 'direccion2', label: 'Piso o departamento (opcional)', autoComplete: 'address-line2', wide: true },
      { name: 'ciudad', label: 'Ciudad', autoComplete: 'address-level2', rules: { required: 'Escribí tu ciudad' } },
      { name: 'provincia', label: 'Provincia', autoComplete: 'address-level1', rules: { required: 'Escribí tu provincia' } },
      { name: 'codigopostal', label: 'Código postal', autoComplete: 'postal-code', rules: { required: 'Escribí tu código postal' } },
    ],
  },
];

const CheckOut = () => {
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState('');
  const { cart, getCartTotal, clearCart } = useCart();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const costs = getOrderCosts(getCartTotal());

  useTitle(orderId ? 'Compra confirmada' : 'Finalizar compra');

  const onSubmit = (data) => {
    setLoading(true);
    const order = {
      buyer: data,
      carrito: cart,
      total: costs.total,
      fecha: serverTimestamp(),
    };

    addDoc(collection(db, 'orders'), order)
      .then((res) => {
        setOrderId(res.id);
        clearCart();
        window.scrollTo({ top: 0, behavior: 'instant' });
      })
      .catch((err) => {
        console.error(err);
        toast.error('No pudimos registrar la compra. Probá de nuevo.');
      })
      .finally(() => setLoading(false));
  };

  if (orderId) {
    return (
      <Message title="¡Gracias por tu compra!" action={<Link to="/" className="btn btn-dark">Volver a la tienda</Link>}>
        Tu número de orden es <strong className="order-id">{orderId}</strong>. Guardalo por si necesitás consultarnos.
      </Message>
    );
  }

  if (!cart.length) return <EmptyCart />;

  return (
    <section className="cart">
      <h1>Finalizar compra</h1>
      <div className="cart-layout">
        <form id="checkout" className="checkout-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {FIELDS.map(({ legend, fields }) => (
            <fieldset key={legend}>
              <legend>{legend}</legend>
              {fields.map(({ name, label, type = 'text', autoComplete, wide, rules }) => (
                <div key={name} className={wide ? 'field wide' : 'field'}>
                  <label htmlFor={name}>{label}</label>
                  <input
                    id={name}
                    type={type}
                    autoComplete={autoComplete}
                    aria-invalid={Boolean(errors[name])}
                    aria-describedby={errors[name] ? `${name}-error` : undefined}
                    {...register(name, rules)}
                  />
                  {errors[name] && <p id={`${name}-error`} className="field-error">{errors[name].message}</p>}
                </div>
              ))}
            </fieldset>
          ))}
        </form>

        <aside className="summary">
          <h2>Tu pedido</h2>
          <ul className="summary-items">
            {cart.map((item) => (
              <li key={item.id}>
                <ProductImage src={item.img} alt="" sizes="104px" />
                <span>{item.quantity} × {splitName(item.name).title}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <OrderCosts costs={costs} />
          <button type="submit" form="checkout" className="btn btn-dark btn-block" disabled={loading}>
            {loading ? 'Registrando compra…' : 'Confirmar compra'}
          </button>
          <Link to="/cart" className="summary-link">Volver al carrito</Link>
        </aside>
      </div>
    </section>
  );
};

export default CheckOut;
