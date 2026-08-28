"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ShopifyCart } from '@/types/shopify';
import { getCart } from '@/lib/shopify/cart-actions';

interface CartContextType {
  cart: ShopifyCart | undefined;
  setCart: React.Dispatch<React.SetStateAction<ShopifyCart | undefined>>;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | undefined>(undefined);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    // Initial fetch of the cart from the server
    getCart().then((serverCart) => {
      setCart(serverCart);
    });
  }, []);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  return (
    <CartContext.Provider value={{ cart, setCart, isCartOpen, openCart, closeCart, toggleCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
