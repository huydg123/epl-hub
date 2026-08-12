import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { JerseyProduct } from '@/data/mockDb';

export interface CartItem {
  product: JerseyProduct;
  quantity: number;
  size: string;
  customName?: string;
  customNumber?: string;
}

interface CartState {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  totalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addToCart: (newItem) => {
        const items = get().items;
        const existingIndex = items.findIndex(
          (item) => item.product.id === newItem.product.id && item.size === newItem.size
        );
        if (existingIndex > -1) {
          const updatedItems = [...items];
          updatedItems[existingIndex].quantity += newItem.quantity;
          set({ items: updatedItems });
        } else {
          set({ items: [...items, newItem] });
        }
      },
      removeFromCart: (productId, size) => {
        set({
          items: get().items.filter(
            (item) => !(item.product.id === productId && item.size === size)
          ),
        });
      },
      updateQuantity: (productId, size, quantity) => {
        const items = get().items;
        const existingIndex = items.findIndex(
          (item) => item.product.id === productId && item.size === size
        );
        if (existingIndex > -1) {
          const updatedItems = [...items];
          updatedItems[existingIndex].quantity = quantity;
          set({ items: updatedItems });
        }
      },
      clearCart: () => set({ items: [] }),
      totalPrice: () => {
        return get().items.reduce((total, item) => total + item.product.price * item.quantity, 0);
      },
    }),
    {
      name: 'footballhub-cart',
    }
  )
);
