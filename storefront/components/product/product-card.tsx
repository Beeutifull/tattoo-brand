"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/types/product";
import { discountPercent, formatPrice } from "@/lib/format";
import { useCurrency } from "@/lib/currency";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { currency } = useCurrency();
  const tBadge = useTranslations("categoryBadges");

  const primary = product.variants[0];
  const discount = discountPercent(primary.priceRSD, primary.compareAtRSD);
  const badge = product.badges?.[0];
  const idx = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block border border-border transition-colors hover:border-primary focus:outline-none"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-card">
        <span className="absolute left-3 top-3 z-10 border border-primary px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary">
          /{idx}
        </span>
        {discount && (
          <span className="absolute right-3 top-3 z-10 bg-destructive px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-foreground">
            -{discount}%
          </span>
        )}
        <Image
          src={product.images[0]?.src ?? "/products/placeholder.svg"}
          alt={product.images[0]?.alt ?? product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
        />
        {badge && (
          <span className="absolute bottom-3 left-3 z-10 border border-foreground bg-background/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest backdrop-blur">
            {tBadge(badge)}
          </span>
        )}
      </div>
      <div className="border-t border-border p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-heading text-2xl uppercase tracking-[0.02em]">
            {product.title}
          </h3>
          <p className="font-mono text-sm font-bold whitespace-nowrap">
            {formatPrice(primary.priceRSD, currency)}
          </p>
        </div>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          /{product.category}
          {product.artist && ` · BY ${product.artist}`}
        </p>
      </div>
    </Link>
  );
}
