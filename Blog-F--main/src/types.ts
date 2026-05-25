export type PageType = 
  | 'home' 
  | 'about' 
  | 'books' 
  | 'book-detail' 
  | 'blog' 
  | 'article-detail' 
  | 'contact' 
  | 'admin';

export type AdminSectionType = 
  | 'dashboard' 
  | 'books' 
  | 'articles' 
  | 'stats' 
  | 'uploads' 
  | 'comments' 
  | 'newsletter' 
  | 'settings';

export interface BookReview {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BookChapter {
  number: number;
  title: string;
  pages: number;
}

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  longDescription?: string;
  coverImage: string;
  status: 'gratuito' | 'brevemente' | 'novo';
  statusLabel: string;
  categories: string[];
  chapters: BookChapter[];
  excerpt: string;
  pubDate: string;
  readTime: string; // e.g. "2h 30m"
  pdfUrl: string;
  downloadCount: number;
  rating: number;
  reviews: BookReview[];
  pagesCount: number;
}

export interface Article {
  id: string;
  title: string;
  subtitle?: string;
  content: string[]; // Parágrafos
  excerpt: string;
  category: 'Devocional' | 'Estudo Bíblico' | 'Reflexão' | 'Fé & Prática' | 'Vida Cristã';
  date: string;
  readTime: string; // e.g. "5 min"
  author: string;
  thumbnail: string;
  tags: string[];
  featuredVerse?: {
    reference: string;
    text: string;
  };
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Devotional {
  id: string;
  verseReference: string;
  verseText: string;
  reflection: string;
  date: string;
}
