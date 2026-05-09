import "server-only";
import type { Product, Collection } from "@/types/product";
import { isMedusaEnabled, MEDUSA_REGION_ID, sdk } from "@/lib/medusa";
import {
  products as mockProducts,
  collections as mockCollections,
} from "@/lib/products";

type AnyMedusaProduct = {
  id: string;
  handle?: string | null;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  thumbnail?: string | null;
  images?: { id?: string; url?: string }[] | null;
  tags?: { value: string }[] | null;
  collection?: { handle?: string | null; title?: string | null } | null;
  variants?: AnyMedusaVariant[] | null;
  metadata?: Record<string, unknown> | null;
};

type AnyMedusaVariant = {
  id: string;
  title?: string | null;
  inventory_quantity?: number | null;
  manage_inventory?: boolean | null;
  calculated_price?: {
    calculated_amount?: number | null;
    original_amount?: number | null;
  } | null;
};

function mapVariant(v: AnyMedusaVariant) {
  const priceRSD = Number(v.calculated_price?.calculated_amount ?? 0);
  const compareRSD = Number(v.calculated_price?.original_amount ?? 0);
  const inStock = (v.inventory_quantity ?? 0) > 0 || !v.manage_inventory;

  return {
    id: v.id,
    size: "standard" as const,
    label: v.title ?? "Default",
    priceRSD,
    compareAtRSD: compareRSD > priceRSD ? compareRSD : undefined,
    inStock,
  };
}

function mapProduct(p: AnyMedusaProduct): Product {
  const images = (p.images ?? [])
    .filter((i) => i.url)
    .map((i) => ({ src: i.url!, alt: p.title }));
  // Use thumbnail as primary image if images array is empty
  if (images.length === 0 && p.thumbnail) {
    images.push({ src: p.thumbnail, alt: p.title });
  }
  return {
    id: p.id,
    slug: p.handle ?? p.id,
    title: p.title,
    shortDescription: p.subtitle ?? "",
    description: p.description ?? "",
    category: ((p.metadata?.category as Product["category"]) ?? "single"),
    collection: p.collection?.handle ?? undefined,
    artist: (p.metadata?.artist as string) ?? undefined,
    tags: (p.tags ?? []).map((t) => t.value),
    images,
    variants: (p.variants ?? []).map(mapVariant),
    rating: undefined,
  };
}

async function fetchAll(): Promise<Product[]> {
  if (!sdk) return mockProducts;
  try {
    const { products } = await sdk.store.product.list({
      limit: 100,
      fields: "*variants.calculated_price,+variants.inventory_quantity,+metadata,+thumbnail",
      ...(MEDUSA_REGION_ID ? { region_id: MEDUSA_REGION_ID } : {}),
    });
    if (!products?.length) return mockProducts;
    return products.map(mapProduct);
  } catch (err) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[medusa] product.list failed, using mock data:", err);
    }
    return mockProducts;
  }
}

export async function getProducts(): Promise<Product[]> {
  return fetchAll();
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  if (!sdk) return mockProducts.find((p) => p.slug === slug);
  try {
    const { products } = await sdk.store.product.list({
      handle: slug,
      fields: "*variants.calculated_price,+variants.inventory_quantity,+metadata,+thumbnail",
      ...(MEDUSA_REGION_ID ? { region_id: MEDUSA_REGION_ID } : {}),
    });
    if (!products?.length) {
      return mockProducts.find((p) => p.slug === slug);
    }
    return mapProduct(products[0]);
  } catch {
    return mockProducts.find((p) => p.slug === slug);
  }
}

export async function getProductsByCategory(
  category: Product["category"],
): Promise<Product[]> {
  const all = await fetchAll();
  return all.filter((p) => p.category === category);
}

export async function getNewProducts(): Promise<Product[]> {
  const all = await fetchAll();
  const tagged = all.filter((p) => p.badges?.includes("new"));
  return tagged.length ? tagged : all.slice(0, 4);
}

export async function getSaleProducts(): Promise<Product[]> {
  const all = await fetchAll();
  return all.filter((p) =>
    p.variants.some((v) => v.compareAtRSD && v.compareAtRSD > v.priceRSD),
  );
}

export async function getFeaturedProducts(limit = 6): Promise<Product[]> {
  const all = await fetchAll();
  return all.slice(0, limit);
}

export async function getCollectionBySlug(
  slug: string,
): Promise<Collection | undefined> {
  if (!isMedusaEnabled) {
    return mockCollections.find((c) => c.slug === slug);
  }
  return mockCollections.find((c) => c.slug === slug);
}

export async function getCollections(): Promise<Collection[]> {
  return mockCollections;
}
