import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { routing } from "@/i18n/routing";
import { getProducts } from "@/lib/products-server";

const BASE = siteConfig.url;

const STATIC_PATHS = [
  "",
  "/shop",
  "/shop/singles",
  "/shop/sleeves",
  "/shop/packs",
  "/shop/new",
  "/shop/sale",
  "/how-it-works",
  "/care-instructions",
  "/about",
  "/artists",
  "/custom",
  "/reviews",
  "/faq",
  "/contact",
  "/shipping",
  "/returns",
  "/privacy",
  "/terms",
  "/cookies",
  "/legal/responsible-person",
  "/login",
  "/register",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${BASE}/${locale}${path}`,
      lastModified: now,
      changeFrequency: path === "" ? "daily" : "weekly",
      priority: path === "" ? 1.0 : path.startsWith("/shop") ? 0.8 : 0.5,
    })),
  );

  const productEntries: MetadataRoute.Sitemap = products.flatMap((p) =>
    routing.locales.map((locale) => ({
      url: `${BASE}/${locale}/products/${p.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  );

  return [...staticEntries, ...productEntries];
}
