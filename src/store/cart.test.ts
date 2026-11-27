import { beforeEach, describe, it, expect } from 'vitest';
import { useAppStore } from './index';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from '../config/constants';
import type { Product } from '../types';

const product = (over: Partial<Product> = {}): Product => ({
  id: 1,
  name: 'Watch A',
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
  size: 40,
  color: 'Black',
  ...over,
});

const resetStore = () =>
  useAppStore.setState({
    user: {
      uid: '', username: '', email: '', phone: '',
      address: '', role: '', createdAt: '', favorites: [],
    },
    isAuthenticated: false,
    cart: { items: [] },
    ui: { toast: null },
  });

describe('cart store', () => {
  beforeEach(resetStore);

  it('adds items and merges identical id/size/color', () => {
    const s = useAppStore.getState();
    s.addToCart(product());
    s.addToCart(product());
    expect(s.getCartCount()).toBe(2);
    expect(useAppStore.getState().cart.items).toHaveLength(1);
  });

  it('keeps different sizes as separate lines', () => {
    const s = useAppStore.getState();
    s.addToCart(product({ size: 40 }));
    s.addToCart(product({ size: 42 }));
    expect(useAppStore.getState().cart.items).toHaveLength(2);
  });

  it('updates quantity and refuses quantities below 1', () => {
    const s = useAppStore.getState();
    s.addToCart(product());
    s.updateCartQuantity(1, 40, 'Black', 3);
    expect(s.getCartCount()).toBe(3);
    s.updateCartQuantity(1, 40, 'Black', 0);
    expect(s.getCartCount()).toBe(3);
  });

  it('removes the matching line only', () => {
    const s = useAppStore.getState();
    s.addToCart(product({ id: 1 }));
    s.addToCart(product({ id: 2 }));
    s.removeFromCart(1, 40, 'Black');
    expect(useAppStore.getState().cart.items.map((i) => i.id)).toEqual([2]);
  });

  it('charges flat shipping below the free-shipping threshold', () => {
    const s = useAppStore.getState();
    s.addToCart(product({ price: FREE_SHIPPING_THRESHOLD - 1 }));
    expect(s.getCartSubtotal()).toBe(FREE_SHIPPING_THRESHOLD - 1);
    expect(s.getCartShipping()).toBe(SHIPPING_COST);
    expect(s.getCartTotal()).toBe(FREE_SHIPPING_THRESHOLD - 1 + SHIPPING_COST);
  });

  it('offers free shipping above the threshold (over $200)', () => {
    const s = useAppStore.getState();
    s.addToCart(product({ price: FREE_SHIPPING_THRESHOLD + 1 }));
    expect(s.getCartShipping()).toBe(0);
    expect(s.getCartTotal()).toBe(FREE_SHIPPING_THRESHOLD + 1);
  });

  it('clearCart empties the cart', () => {
    const s = useAppStore.getState();
    s.addToCart(product());
    s.clearCart();
    expect(useAppStore.getState().cart.items).toHaveLength(0);
  });
});
