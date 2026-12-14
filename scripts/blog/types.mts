export interface SeedPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** public/images/stock altındaki dosya adı (uzantısız) */
  cover: string;
  coverAlt: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  keywords: string[];
  related: string[];
  daysAgo: number;
  body: string;
}
