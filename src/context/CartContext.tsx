import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { ProductItem } from '../data/productsData';

export interface CartEntry {
  product: ProductItem;
  variant: string;
  quantity: number;
}

interface CartContextValue {
  items: CartEntry[];
  isDrawerOpen: boolean;
  toastMessage: string | null;
  totalItems: number;
  subtotal: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: ProductItem, variant?: string, quantity?: number) => void;
  removeFromCart: (productId: string, variant: string) => void;
  updateQuantity: (productId: string, variant: string, quantity: number) => void;
  clearCart: () => void;
  dismissToast: () => void;
}

const STORAGE_KEY = 'arber_barber_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartEntry[]) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = (product: ProductItem, variant?: string, quantity = 1) => {
    const chosenVariant = variant ?? product.variants[0] ?? 'Standard';
    setItems((prev) => {
      const existing = prev.find(
        (entry) => entry.product.id === product.id && entry.variant === chosenVariant
      );
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id && entry.variant === chosenVariant
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [...prev, { product, variant: chosenVariant, quantity }];
    });
    setToastMessage(`Added ${product.name} (${chosenVariant}) to bag`);
    setIsDrawerOpen(true);
  };

  const removeFromCart = (productId: string, variant: string) => {
    setItems((prev) =>
      prev.filter((entry) => !(entry.product.id === productId && entry.variant === variant))
    );
  };

  const updateQuantity = (productId: string, variant: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variant);
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.product.id === productId && entry.variant === variant
          ? { ...entry, quantity }
          : entry
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        toastMessage,
        totalItems,
        subtotal,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        dismissToast: () => setToastMessage(null),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
