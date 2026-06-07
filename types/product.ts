// types/product.ts

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  collection: string;
  priceFrom: number;
  priceTo: number;
  currency: string;
  tags: string[];
  images: { url: string; altText: string | null }[];
  variants: {
    id: string;
    title: string;
    price: number;
    availableForSale: boolean;
    options: { name: string; value: string }[];
  }[];
}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description: string;
  imageUrl?: string;
  products: Product[];
}
