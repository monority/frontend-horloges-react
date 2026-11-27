export interface User {
  uid: string;
  username: string;
  email: string;
  phone: string;
  address: string;
  role: string;
  createdAt: string;
  favorites: Product[];
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice: number | null;
  discount: number;
  image: string;
  images: string[];
  description: string;
  rating: number;
  reviews: number;
  stock: number;
  isNew: boolean;
  category: 'men' | 'women';
  movement: string;
  sizes: number[];
  colors: string[];
  features: string[];
  quantity?: number;
  size?: number | string;
  color?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  count: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Cart {
  items: CartItem[];
}

export interface UI {
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
}