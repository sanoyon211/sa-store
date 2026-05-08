import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useRecentlyViewedStore = create(
  persist(
    (set, get) => ({
      recentlyViewed: [],
      addProduct: (product) => {
        const current = get().recentlyViewed;
        const filtered = current.filter(p => p.id !== product.id);
        set({
          recentlyViewed: [product, ...filtered].slice(0, 4)
        });
      },
    }),
    {
      name: 'recently-viewed-storage',
    }
  )
);
