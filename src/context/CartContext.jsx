import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  const addItem = () => setCartCount(prev => prev + 1);
  const removeItem = () =>
    setCartCount(prev => (prev > 0 ? prev - 1 : 0));

  return (
    <CartContext.Provider value={{ cartCount, addItem, removeItem }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
