export type CategoryId =
  | 'all'
  | 'covers'
  | 'chargers'
  | 'drones'
  | 'gaming'
  | 'lights'
  | 'tripods'
  | 'gifts';

export interface ProductSpec {
  icon: 'camera' | 'battery' | 'speed' | 'shield' | 'bolt' | 'gamepad' | 'sun' | 'ruler';
  label: string;
  value: string;
}

export interface ProductEdition {
  id: string;
  label: string;
  cartName: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  fullName: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  image: string;
  gallery: string[];
  alt: string;
  description: string;
  rating: string;
  reviewsCount: number;
  badge?: string;
  trending?: boolean;
  editions: ProductEdition[];
  specs: ProductSpec[];
  pairWithIds: string[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
}

export interface OrderRecord {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  postalCode: string;
  paymentMethod: 'upi' | 'cod';
  items: CartItem[];
  total: number;
  createdAt: string;
}

export type AppView = 'home' | 'catalog' | 'detail';

export type PriceOverrides = Record<string, number>;
