'use client';

import { useQuery } from '@tanstack/react-query';
import { PRODUCTS, JerseyProduct } from '@/data/mockDb';

export const shopService = {
  getProducts: async (): Promise<JerseyProduct[]> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return PRODUCTS;
  },
  getProductById: async (id: string): Promise<JerseyProduct | undefined> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return PRODUCTS.find((p) => p.id === id);
  },
};

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: shopService.getProducts,
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => shopService.getProductById(id),
    enabled: !!id,
  });
}
