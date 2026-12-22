export type MenuCategoryId =
  | 'all'
  | 'kebabs'
  | 'stews'
  | 'traditional'
  | 'rice'
  | 'starters'
  | 'salads'
  | 'drinks'
  | 'desserts';

export interface MenuCategory {
  id: MenuCategoryId;
  title: string;
  shortTitle: string;
  subtitle: string;
  motif: 'flame' | 'bowl' | 'crown' | 'grain' | 'leaf' | 'garden' | 'drop' | 'rose';
}

export interface MenuItem {
  id: string;
  number: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  longDescription: string;
  ingredients: string[];
  servingNote: string;
  pairing: string;
  isChefSpecial?: boolean;
  image?: string;
  imageAlt?: string;
  toneVariant: number;
}

export interface CartItem {
  dish: MenuItem;
  quantity: number;
}

export interface InteriorSpace {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
  span: 'wide' | 'tall' | 'square';
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  quote: string;
  occasion: string;
}

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
