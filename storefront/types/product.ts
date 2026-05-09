export type ProductCategory =
  | "single"
  | "sleeve"
  | "pack"
  | "mystery"
  | "custom";

export type ProductSize =
  | "mini"
  | "standard"
  | "large"
  | "half-sleeve"
  | "full-sleeve";

export type ProductVariant = {
  id: string;
  size: ProductSize;
  label: string;
  /** Price in RSD (base currency). EUR is computed via fixed rate. */
  priceRSD: number;
  compareAtRSD?: number;
  inStock: boolean;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: ProductCategory;
  collection?: string;
  artist?: string;
  tags: string[];
  images: { src: string; alt: string }[];
  variants: ProductVariant[];
  badges?: ("new" | "bestseller" | "sale" | "limited")[];
  rating?: { average: number; count: number };
};

export type CartItem = {
  productId: string;
  variantId: string;
  quantity: number;
  title: string;
  variantLabel: string;
  unitPriceRSD: number;
  image?: string;
};

export type Collection = {
  slug: string;
  title: string;
  description: string;
  cover?: string;
  productIds: string[];
};
