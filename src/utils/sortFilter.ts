import type { Product } from '../types';

export type SortKey = 'featured' | 'relevance' | 'price-low' | 'price-high' | 'rating' | 'newest';

/**
 * Sort a product list (stable copy). 'featured'/'relevance' keep original order.
 * Shared by Shop and Search.
 */
export const sortProducts = (products: Product[], sortBy: SortKey): Product[] =>
  [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'newest': return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      case 'rating': return (b.rating || 0) - (a.rating || 0);
      default: return 0;
    }
  });

/** Inclusive min/max price range check (open ranges use Infinity). */
export const inPriceRange = (product: Product, min: number, max: number): boolean =>
  product.price >= min && product.price <= max;
