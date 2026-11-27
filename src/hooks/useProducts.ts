import { useState, useEffect, useCallback, useRef } from 'react';
import { productService, CategoryFilter } from '../services/productService';
import { useAsync } from './useAsync';
import type { Product } from '../types';

interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
}

interface UseProductReturn {
  product: Product | null;
  loading: boolean;
  error: string | null;
}

interface UseSearchProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  search: (q: string) => Promise<void>;
}

export const useProducts = (category: CategoryFilter = 'all'): UseProductsReturn => {
  const { data, loading, error } = useAsync(() => productService.getByCategory(category), [category]);
  return { products: data ?? [], loading, error };
};

export const useProduct = (id: number | undefined): UseProductReturn => {
  const { data, loading, error } = useAsync(
    () => id ? productService.getById(id) : Promise.resolve(null),
    [id]
  );
  return { product: data, loading, error };
};

export const useFeaturedProducts = (): UseProductsReturn => {
  const { data, loading, error } = useAsync(() => productService.getFeatured(), []);
  return { products: data ?? [], loading, error };
};

export const useSearchProducts = (query: string): UseSearchProductsReturn => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const reqId = useRef(0);

  const search = useCallback(async (q: string) => {
    if (!q) { setProducts([]); return; }
    const id = ++reqId.current;
    setLoading(true);
    setError(null);
    try {
      const data = await productService.search(q);
      // Ignore stale responses (slow earlier query finishing after a newer one)
      if (id === reqId.current) setProducts(data);
    } catch (err) {
      if (id === reqId.current) setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      if (id === reqId.current) setLoading(false);
    }
  }, []);

  useEffect(() => { search(query); }, [query, search]);

  return { products, loading, error, search };
};
