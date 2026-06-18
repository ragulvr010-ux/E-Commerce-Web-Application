import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart') || '[]');
    } catch { return []; }
  });

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)); }, [cart]);

  const addItem = ({ productId, product, quantity = 1 }) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx].quantity += quantity;
        return copy;
      }
      return [...prev, { productId, product, quantity }];
    });
  };

  const updateItem = (productId, quantity) => setCart((prev) => prev.map((i) => i.productId === productId ? { ...i, quantity } : i));
  const removeItem = (productId) => setCart((prev) => prev.filter((i) => i.productId !== productId));
  const clear = () => setCart([]);

  const total = cart.reduce((s, i) => s + (i.product.price || 0) * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addItem, updateItem, removeItem, clear, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
