export interface Product {
  id: string;
  title: string;
  price: number;
  comparePrice?: number;
  image: string;
  hoverImage?: string;
  rating: number;
  reviews: number;
  tags?: string[];
  badges?: {
    text: string;
    color: string; // hex
    bg: string; // hex
  }[];
  isBestSeller?: boolean;
}

export interface Category {
  id: string;
  title: string;
  image: string;
  link: string;
}

export interface BlogPost {
  id: string;
  title: string;
  image: string;
  category: string;
  excerpt: string;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  rating: number;
}
