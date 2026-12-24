import { useEffect, useState } from 'react';
import { CartContext } from './cart';

const readStoredCart = () => {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch {
    return [];
  }
};

const limitToStock = (product, quantity) => Math.min(quantity, product.stock ?? quantity);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(readStoredCart);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const getItemQuantity = (productId) =>
    cart.find((item) => item.id === productId)?.quantity ?? 0;

  const isInCart = (productId) => cart.some((item) => item.id === productId);

  const addToCart = (product, qty) => {
    if (isInCart(product.id)) {
      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: limitToStock(product, item.quantity + qty) }
          : item
      ));
      return;
    }
    setCart([...cart, { ...product, quantity: limitToStock(product, qty) }]);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map((item) =>
      item.id === productId ? { ...item, quantity: limitToStock(item, newQuantity) } : item
    ));
  };

  const clearCart = () => setCart([]);

  const getCartQuantity = () => cart.reduce((total, item) => total + item.quantity, 0);

  const getCartTotal = () => cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, getItemQuantity, getCartQuantity, getCartTotal, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
};
