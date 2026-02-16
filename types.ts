export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: 'Fundamental' | 'Technology' | 'Ecosystem' | 'Developer';
  readTime: string;
  content?: string; // Markdown content
  imageGradient: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export enum AppView {
  HOME = 'HOME',
  ARTICLE = 'ARTICLE',
}