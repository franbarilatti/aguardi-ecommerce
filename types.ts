
export type ProductCategory = 
  | 'daily-baby' 
  | 'daily-kid' 
  | 'gala-baby' 
  | 'gala-kid' 
  | 'gala-teen' 
  | 'gala-woman' 
  | 'gala-man' 
  | 'accesorios' 
  | 'pre-loved';

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  ecoFriendly: boolean;
  unisex?: boolean;
  aiFitScore?: number; // 0-100 match score
  stock?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  role: 'admin' | 'client' | 'guest';
  avatar?: string;
}

export enum SecurityLevel {
  STANDARD = 'STANDARD',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}
