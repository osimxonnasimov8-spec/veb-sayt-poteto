import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

const CART_KEY = 'snack_shop_cart';

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {
      localStorage.removeItem(CART_KEY);
    }
  }, []);

  const persist = (next) => {
    setItems(next);
    localStorage.setItem(CART_KEY, JSON.stringify(next));
  };

  const addToCart = (product, qty = 1) => {
  const count = Math.max(1, Number(qty) || 1);
  const exists = items.find((item) => item.id === product.id);
  if (exists) {
    persist(
      items.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + count } : item
      )
    );
  } else {
    persist([...items, { ...product, qty: count }]);
  }
};

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    persist(
      items.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  };

  const removeFromCart = (id) => {
    persist(items.filter((item) => item.id !== id));
  };

  const clearCart = () => persist([]);

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        totalCount,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);