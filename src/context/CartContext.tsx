import React, { createContext, useContext, useState } from "react";
import type { Cart, CartLine } from "../types/product";

const STORAGE_KEY = "bundle-cart";

// default cart
const defaultCart: Cart = [
  { productId: "wyze-cam-v4", variantId: "white", quantity: 1 },
  { productId: "wyze-cam-pan-v3", variantId: "white", quantity: 2 },
  { productId: "wyze-sense-motion-sensor", variantId: "default", quantity: 2 },
  { productId: "wyze-sense-hub", variantId: "default", quantity: 1 },
  { productId: "wyze-microsd-256gb", variantId: "default", quantity: 2 },
  { productId: "wyze-cam-unlimited", variantId: "default", quantity: 1 },
];

interface CartContextValue {
  cart: Cart;
  activeVariants: Record<string, string>;
  setQuantity: (productId: string, variantId: string, quantity: number) => void;
  setActiveVariant: (productId: string, variantId: string) => void;
  getQuantity: (productId: string, variantId: string) => number;
  saveSystem: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<Cart>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved) as Cart;
      } catch {
        return defaultCart;
      }
    }
    return defaultCart;
  });

  const [activeVariants, setActiveVariants] = useState<Record<string, string>>(
    {},
  );

  const getQuantity = (productId: string, variantId: string) => {
    const line = cart.find(
      (l) => l.productId === productId && l.variantId === variantId,
    );
    return line ? line.quantity : 0;
  };

  const setQuantity = (
    productId: string,
    variantId: string,
    quantity: number,
  ) => {
    setCart((prev) => {
      const exists = prev.some(
        (l) => l.productId === productId && l.variantId === variantId,
      );
      if (exists) {
        return prev.map((l) =>
          l.productId === productId && l.variantId === variantId
            ? { ...l, quantity }
            : l,
        );
      }
      return [...prev, { productId, variantId, quantity }];
    });
  };

  const setActiveVariant = (productId: string, variantId: string) => {
    setActiveVariants((prev) => ({ ...prev, [productId]: variantId }));
  };

  const saveSystem = () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(cart.filter((line) => line.quantity > 0)),
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        activeVariants,
        setQuantity,
        setActiveVariant,
        getQuantity,
        saveSystem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside a CartProvider");
  return ctx;
};
