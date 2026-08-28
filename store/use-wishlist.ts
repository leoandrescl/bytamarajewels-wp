import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ShopifyProduct } from '@/types/shopify';

interface WishlistState {
  items: ShopifyProduct[];
  addItem: (product: ShopifyProduct) => void;
  removeItem: (handle: string) => void;
  isInWishlist: (handle: string) => boolean;
  mounted: boolean;
  setMounted: (mounted: boolean) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      mounted: false,
      setMounted: (mounted) => set({ mounted }),
      addItem: (product) => {
        if (!get().isInWishlist(product.handle)) {
          set((state) => ({ items: [...state.items, product] }));
        }
      },
      removeItem: (handle) => {
        set((state) => ({ items: state.items.filter((i) => i.handle !== handle) }));
      },
      isInWishlist: (handle) => {
        return get().items.some((i) => i.handle === handle);
      },
    }),
    {
      name: 'wishlist-storage',
      onRehydrateStorage: () => (state) => {
        state?.setMounted(true);
      },
    }
  )
);
