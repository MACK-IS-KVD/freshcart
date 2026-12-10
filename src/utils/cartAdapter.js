import { useCart } from '../context/CartContext';

export function useCartActions() {
  const cart = useCart();

  const addToCart = (product, qty = 1) => {
    const id = typeof product === 'object' ? product.id : product;

    if (typeof cart.setQuantity === 'function') {
      return cart.setQuantity(id, cart.getQuantity(id) + qty);
    }

    if (typeof cart.addToCart === 'function') {
      for (let i = 0; i < qty; i++) {
        cart.addToCart(id);
      }
    }
  };

  const quantityInCart = (id) => cart.getQuantity(id);

  return {
    addToCart,
    quantityInCart,
    connected: true
  };
}