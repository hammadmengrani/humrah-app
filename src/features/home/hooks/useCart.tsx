import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface CartContextValue {
  addedIds: ReadonlySet<string>;
  addItem: (serviceId: string) => void;
  addItems: (serviceIds: string[]) => void;
  clearCart: () => void;
  removeItem: (serviceId: string) => void;
  toggleItem: (serviceId: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const [addedIds, setAddedIds] = useState<Set<string>>(() => new Set());

  const addItem = useCallback((serviceId: string) => {
    setAddedIds((current) => {
      if (current.has(serviceId)) {
        return current;
      }

      const next = new Set(current);
      next.add(serviceId);

      return next;
    });
  }, []);

  const addItems = useCallback((serviceIds: string[]) => {
    setAddedIds((current) => {
      const next = new Set(current);
      serviceIds.forEach((serviceId) => next.add(serviceId));

      return next;
    });
  }, []);

  const removeItem = useCallback((serviceId: string) => {
    setAddedIds((current) => {
      if (!current.has(serviceId)) {
        return current;
      }

      const next = new Set(current);
      next.delete(serviceId);

      return next;
    });
  }, []);

  const toggleItem = useCallback((serviceId: string) => {
    setAddedIds((current) => {
      const next = new Set(current);

      if (next.has(serviceId)) {
        next.delete(serviceId);
      } else {
        next.add(serviceId);
      }

      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setAddedIds((current) => (current.size === 0 ? current : new Set()));
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      addedIds,
      addItem,
      addItems,
      clearCart,
      removeItem,
      toggleItem,
    }),
    [addedIds, addItem, addItems, clearCart, removeItem, toggleItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextValue => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider.');
  }

  return context;
};
