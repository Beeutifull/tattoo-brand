export type ProductCategory = "single" | "sleeve" | "pack" | "mystery";

export type ProductSize = "mini" | "standard" | "large" | "half-sleeve" | "full-sleeve";

export interface ProductVariant {
  id: string;
  size: ProductSize;
  label: string;
  priceEur: number;
  msrpEur?: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  images: string[];
  variants: ProductVariant[];
  tags: string[];
  isNew?: boolean;
  isOnSale?: boolean;
}

export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface Collection {
  slug: string;
  name: string;
  description: string;
  hero?: string;
  productIds: string[];
}
