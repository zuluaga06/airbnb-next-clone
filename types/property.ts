export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
