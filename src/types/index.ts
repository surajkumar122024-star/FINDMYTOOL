export interface Tool {
  id: string;
  slug: string;
  name: string;
  category: string;
  rating: number;
  pricing: 'Free' | 'Paid' | 'Free / Paid' | string;
  shortDescription: string;
  website: string;
  tags: string[];
  /** Short factual pricing note, only set when verified against the official site. */
  pricingNote?: string;
  /** Month when the pricing model was last checked against the official site. */
  pricingChecked?: string;
}

export interface Category {
  name: string;
  slug: string;
  iconName: string;
  description: string;
  count: number;
}
