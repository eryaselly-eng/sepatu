import type { ImagePlaceholder } from './placeholder-images';

export type Product = {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  sizes: number[];
  images: ImagePlaceholder[];
  category: 'Running' | 'Lifestyle' | 'Basketball' | 'Sepak Bola';
};

export type CartItem = {
  id: string; // A unique ID for the cart item, e.g., `${productId}-${size}`
  product: Product;
  size: number;
  quantity: number;
};

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  phone: string;
};
