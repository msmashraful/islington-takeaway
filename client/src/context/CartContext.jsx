import { useEffect, useMemo, useState } from "react";
import { CartContext } from "./cartContextObject";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, spicyLevel = "medium") => {
    setCartItems((prev) => {
      const existingItem = prev.find(
        (item) => item.id === product.id && item.spicyLevel === spicyLevel
      );

      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id && item.spicyLevel === spicyLevel
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1, spicyLevel }];
    });
  };

  const increaseQuantity = (id, spicyLevel) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.spicyLevel === spicyLevel
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id, spicyLevel) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id && item.spicyLevel === spicyLevel
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id, spicyLevel) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.id === id && item.spicyLevel === spicyLevel)
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cartItems");
  };

  const cartCount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}