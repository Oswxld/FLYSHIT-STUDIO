export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum AppView {
  HOME = 'HOME',
  SHOP = 'SHOP',
  LAB = 'LAB',
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: number;
}
