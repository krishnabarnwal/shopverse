// src/CartContext.jsx
// Fixed: added clearCart, normalised name/title so cart shows product names correctly
import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const addToCart = (product) => {
    // Normalise: products.js uses `title`, older productDB used `name`
    const normalisedProduct = {
      ...product,
      name: product.name || product.title,
    };

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === normalisedProduct.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === normalisedProduct.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...normalisedProduct, quantity: 1 }];
    });
  };

  const updateQuantity = (id, newQuantity) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  // Required by Checkout.jsx
  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{ cartItems, totalItems, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
