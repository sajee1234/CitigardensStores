export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'kit' | 'component' | 'control' | 'fertigation';
  price: number;
  shortDescription: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  image: string;
  reviews?: Review[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}