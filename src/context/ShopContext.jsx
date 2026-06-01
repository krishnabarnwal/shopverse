import { createContext, useState, useEffect, useMemo, useContext } from 'react';

export const ShopContext = createContext();

// Custom hook for easier imports in components
export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
  // Initialize state from LocalStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('shopverse_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Sync cart to LocalStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('shopverse_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return; // Prevent going below 1
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  // useMemo prevents recalculating totals on every single render
  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  return (
    <ShopContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};