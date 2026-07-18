"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type CartItem = {
  id: string;
  title: string;
  brand: string;
  price: number;
  image: string;
  size: string;
  qty: number;
};

type MarketplaceState = {
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  authOpen: boolean;
  authMode: "login" | "register";
  searchOpen: boolean;
  addToCart: (item: Omit<CartItem, "qty">) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  setCartOpen: (open: boolean) => void;
  setAuthOpen: (open: boolean) => void;
  setAuthMode: (mode: "login" | "register") => void;
  setSearchOpen: (open: boolean) => void;
  cartCount: () => number;
  cartTotal: () => number;
};

export const useMarketplace = create<MarketplaceState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      cartOpen: false,
      authOpen: false,
      authMode: "login",
      searchOpen: false,
      addToCart: (item) =>
        set((s) => {
          const existing = s.cart.find((c) => c.id === item.id);
          if (existing) {
            return {
              cart: s.cart.map((c) =>
                c.id === item.id ? { ...c, qty: c.qty + 1 } : c
              ),
            };
          }
          return { cart: [...s.cart, { ...item, qty: 1 }] };
        }),
      removeFromCart: (id) =>
        set((s) => ({ cart: s.cart.filter((c) => c.id !== id) })),
      updateQty: (id, qty) =>
        set((s) => ({
          cart: s.cart.map((c) => (c.id === id ? { ...c, qty: Math.max(1, qty) } : c)),
        })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (id) =>
        set((s) => ({
          wishlist: s.wishlist.includes(id)
            ? s.wishlist.filter((w) => w !== id)
            : [...s.wishlist, id],
        })),
      setCartOpen: (open) => set({ cartOpen: open }),
      setAuthOpen: (open) => set({ authOpen: open }),
      setAuthMode: (mode) => set({ authMode: mode }),
      setSearchOpen: (open) => set({ searchOpen: open }),
      cartCount: () => get().cart.reduce((acc, c) => acc + c.qty, 0),
      cartTotal: () => get().cart.reduce((acc, c) => acc + c.price * c.qty, 0),
    }),
    {
      name: "dripagain-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ cart: s.cart, wishlist: s.wishlist }),
    }
  )
);
