import { describe, it, expect } from 'vitest';
import { sortProducts, inPriceRange, type SortKey } from './sortFilter';
import type { Product } from '../types';

const product = (over: Partial<Product>): Product => ({
  id: 1,
  name: 'Watch',
  brand: 'Brand',
  price: 100,
  originalPrice: null,
  discount: 0,
  image: '',
  images: [],
  description: '',
  rating: 4,
  reviews: 10,
  stock: 5,
  isNew: false,
  category: 'men',
  movement: 'Automatic',
  sizes: [40],
  colors: ['Black'],
  features: [],
  ...over,
});

describe('sortProducts', () => {
  const items = [
    product({ id: 1, price: 300, rating: 4.2, isNew: false }),
    product({ id: 2, price: 100, rating: 4.9, isNew: true }),
    product({ id: 3, price: 200, rating: 0, isNew: false }),
  ];

  it('sorts by price ascending', () => {
    expect(sortProducts(items, 'price-low').map((p) => p.id)).toEqual([2, 3, 1]);
  });

  it('sorts by price descending', () => {
    expect(sortProducts(items, 'price-high').map((p) => p.id)).toEqual([1, 3, 2]);
  });

  it('sorts by rating, treating missing rating as 0', () => {
    expect(sortProducts(items, 'rating').map((p) => p.id)).toEqual([2, 1, 3]);
  });

  it('sorts new items first', () => {
    expect(sortProducts(items, 'newest')[0].id).toBe(2);
  });

  it('keeps original order for featured/relevance', () => {
    expect(sortProducts(items, 'featured').map((p) => p.id)).toEqual([1, 2, 3]);
    expect(sortProducts(items, 'relevance' as SortKey).map((p) => p.id)).toEqual([1, 2, 3]);
  });

  it('does not mutate the input array', () => {
    const copy = [...items];
    sortProducts(items, 'price-low');
    expect(items).toEqual(copy);
  });
});

describe('inPriceRange', () => {
  it('matches inclusive bounds', () => {
    const p = product({ price: 100 });
    expect(inPriceRange(p, 0, 100)).toBe(true);
    expect(inPriceRange(p, 100, 200)).toBe(true);
    expect(inPriceRange(p, 101, 500)).toBe(false);
  });

  it('handles open ranges (Infinity)', () => {
    const p = product({ price: 5000 });
    expect(inPriceRange(p, 1000, Infinity)).toBe(true);
    expect(inPriceRange(p, 0, Infinity)).toBe(true);
  });
});
