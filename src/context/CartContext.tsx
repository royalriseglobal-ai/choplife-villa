"use client";

import React, { createContext, useContext, useState } from "react";
import { MenuItem, SpiceLevel } from "@/data/menu";

export interface CartItem {
  key: string; // unique combo of item.id + spiceLevel
  item: MenuItem;
  quantity: number;
  spiceLevel?: SpiceLevel;
}

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  isBookingOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  setIsBookingOpen: (open: boolean) => void;
  addToCart: (item: MenuItem, spiceLevel?: SpiceLevel) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const addToCart = (item: MenuItem, spiceLevel?: SpiceLevel) => {
    const key = `${item.id}-${spiceLevel || "standard"}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { key, item, quantity: 1, spiceLevel }];
    });
  };

  const updateQuantity = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.key === key ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeFromCart = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce(
    (sum, i) => sum + i.item.price * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        isBookingOpen,
        setIsCartOpen,
        setIsBookingOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}