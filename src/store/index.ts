import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, User, CartItem, Cart, UI } from '../types';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from '../config/constants';

const EMPTY_USER: User = {
  uid: '',
  username: '',
  email: '',
  phone: '',
  address: '',
  role: '',
  createdAt: '',
  favorites: [],
};

interface AppStore {
  user: User;
  isAuthenticated: boolean;
  cart: Cart;
  ui: UI;
  setUser: (userData: Partial<User> | null) => void;
  logout: () => Promise<void>;
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: number) => boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (id: number, size: number | string, color: string) => void;
  updateCartQuantity: (id: number, size: number | string, color: string, quantity: number) => void;
  clearCart: () => void;
  getCartCount: () => number;
  getCartSubtotal: () => number;
  getCartShipping: () => number;
  getCartTotal: () => number;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  hideToast: () => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      user: { ...EMPTY_USER },
      isAuthenticated: false,
      cart: { items: [] },
      ui: { toast: null },

      setUser: (userData) => set({
        user: userData ? { ...EMPTY_USER, ...userData } : { ...EMPTY_USER },
        isAuthenticated: !!userData,
      }),

      logout: async () => {
        get().setUser(null);
        get().clearCart();
      },

      toggleFavorite: (product) => {
        const { user } = get();
        const favs = user.favorites ?? [];
        const exists = favs.some((f) => f.id === product.id);
        set({
          user: {
            ...user,
            favorites: exists
              ? favs.filter((f) => f.id !== product.id)
              : [...favs, product],
          },
        });
      },

      isFavorite: (productId) => get().user.favorites?.some((f) => f.id === productId) ?? false,

      addToCart: (product) => {
        const { cart } = get();
        const key = (i: CartItem) => `${i.id}-${i.size}-${i.color}`;
        const pKey = key(product as unknown as CartItem);
        const exists = cart.items.find((i) => key(i) === pKey);
        const items = exists
          ? cart.items.map((i) =>
              key(i) === pKey
                ? { ...i, quantity: i.quantity + (product.quantity ?? 1) }
                : i
            )
          : [...cart.items, { ...product, quantity: product.quantity ?? 1 }];
        set({ cart: { ...cart, items } });
        get().showToast(`${product.name} added to cart`, 'success');
      },

      removeFromCart: (id, size, color) => {
        const { cart } = get();
        set({
          cart: {
            ...cart,
            items: cart.items.filter(
              (i) => !(i.id === id && i.size === size && i.color === color)
            ),
          },
        });
      },

      updateCartQuantity: (id, size, color, quantity) => {
        if (quantity < 1) return;
        const { cart } = get();
        set({
          cart: {
            ...cart,
            items: cart.items.map((i) =>
              i.id === id && i.size === size && i.color === color
                ? { ...i, quantity }
                : i
            ),
          },
        });
      },

      clearCart: () => set((s) => ({ cart: { ...s.cart, items: [] } })),

      getCartCount: () => get().cart.items.reduce((t, i) => t + i.quantity, 0),

      getCartSubtotal: () => get().cart.items.reduce((t, i) => t + i.price * i.quantity, 0),

      getCartShipping: () =>
        get().getCartSubtotal() > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST,

      getCartTotal: () => get().getCartSubtotal() + get().getCartShipping(),

      // Dismissal timing lives in the Toast component (single timer, pausable)
      showToast: (message, type = 'info') => {
        set((s) => ({ ui: { ...s.ui, toast: { message, type } } }));
      },

      hideToast: () => set((s) => ({ ui: { ...s.ui, toast: null } })),
    }),
    {
      name: 'HORLOGÉ-2026',
      partialize: (state) => ({
        cart: state.cart,
        user: state.user?.uid ? state.user : {},
      }),
      // Reload: re-derive the session flag from the persisted user
      // (only cart + user are persisted; uid is the single source of truth)
      merge: (persisted, current) => {
        const p = persisted as Partial<AppStore> | undefined;
        return {
          ...current,
          ...p,
          isAuthenticated: !!p?.user?.uid,
        };
      },
    }
  )
);

export const useAuth = () => {
  const user = useAppStore((s) => s.user);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const setUser = useAppStore((s) => s.setUser);
  const logout = useAppStore((s) => s.logout);
  return { user, isAuthenticated, setUser, logout };
};

export const useCart = () => {
  const items = useAppStore((s) => s.cart.items);
  const addToCart = useAppStore((s) => s.addToCart);
  const removeFromCart = useAppStore((s) => s.removeFromCart);
  const updateCartQuantity = useAppStore((s) => s.updateCartQuantity);
  const clearCart = useAppStore((s) => s.clearCart);
  const getCartCount = useAppStore((s) => s.getCartCount);
  const getCartSubtotal = useAppStore((s) => s.getCartSubtotal);
  const getCartShipping = useAppStore((s) => s.getCartShipping);
  const getCartTotal = useAppStore((s) => s.getCartTotal);
  return {
    items,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartCount,
    getCartSubtotal,
    getCartShipping,
    getCartTotal,
  };
};

export const useFavorites = () => {
  const favorites = useAppStore((s) => s.user.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const isFavorite = useAppStore((s) => s.isFavorite);
  return { favorites, toggleFavorite, isFavorite };
};

export const useUI = () => {
  const toast = useAppStore((s) => s.ui.toast);
  const showToast = useAppStore((s) => s.showToast);
  const hideToast = useAppStore((s) => s.hideToast);
  return { toast, showToast, hideToast };
};