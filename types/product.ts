export type CategorySlug = "sarees" | "shirts" | "trunks";

export interface ProductImage {
  url: string;
  alt: string;
}

export interface Review {
  author: string;
  rating: number;
  comment: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: CategorySlug;
  description: string;
  /** Product code shown to the customer and sent on WhatsApp. */
  sku: string;
  price: number;
  mrp: number;
  color: string | null;
  /** Free-form facts shown in the "Details" table (fabric, weave, ...). */
  details: Record<string, string>;
  images: ProductImage[];
  reviews: Review[];
}
