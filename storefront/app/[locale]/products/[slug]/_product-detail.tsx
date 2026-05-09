"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronRight, Star, Truck, Undo2, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/product/product-grid";
import { discountPercent, formatPrice } from "@/lib/format";
import { useCurrency } from "@/lib/currency";
import { useCartStore } from "@/lib/cart-store";
import type { Product } from "@/types/product";

export function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const t = useTranslations("product");
  const tCommon = useTranslations("common");
  const { currency } = useCurrency();
  const addItem = useCartStore((s) => s.addItem);

  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? "",
  );
  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];
  const discount = selectedVariant
    ? discountPercent(selectedVariant.priceRSD, selectedVariant.compareAtRSD)
    : null;

  const handleAddToBag = () => {
    if (!selectedVariant) return;
    addItem(product, selectedVariant);
    toast.success(`${product.title} · ${selectedVariant.label}`, {
      description: tCommon("addToBag"),
    });
  };

  return (
    <>
      {/* Breadcrumb */}
      <nav className="border-b border-border">
        <div className="mx-auto flex max-w-[1500px] items-center gap-2 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:px-10">
          <Link href="/" className="hover:text-foreground">
            {t("breadcrumbHome")}
          </Link>
          <ChevronRight className="size-3" />
          <Link href="/shop" className="hover:text-foreground">
            {t("breadcrumbShop")}
          </Link>
          <ChevronRight className="size-3" />
          <span className="text-foreground">{product.title}</span>
        </div>
      </nav>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 md:grid-cols-2">
        {/* Gallery */}
        <div className="border-b border-border md:border-b-0 md:border-r">
          <div className="relative aspect-square overflow-hidden border-b border-border bg-card">
            <span className="absolute left-4 top-4 z-10 border border-primary px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary">
              /catalogue-04
            </span>
            <Image
              src={product.images[0]?.src ?? "/products/placeholder.svg"}
              alt={product.images[0]?.alt ?? product.title}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-px bg-border">
            {Array.from({ length: 4 }).map((_, i) => (
              <button
                key={i}
                type="button"
                className="relative aspect-square overflow-hidden bg-card"
                aria-label={`Image ${i + 1}`}
              >
                <Image
                  src={product.images[0]?.src ?? "/products/placeholder.svg"}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-cover opacity-60"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="border-b border-border p-6 md:p-10">
            {product.artist && (
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                / {t("byArtist", { artist: product.artist })}
              </p>
            )}
            <h1 className="font-heading text-5xl uppercase leading-[0.95] tracking-[0.02em] md:text-7xl">
              {product.title}
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              {product.shortDescription}
            </p>

            {product.rating && (
              <div className="mt-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={
                        i < Math.round(product.rating!.average)
                          ? "size-3 fill-primary text-primary"
                          : "size-3 text-muted-foreground"
                      }
                    />
                  ))}
                </div>
                <span>
                  {t("rating", {
                    rating: product.rating.average.toFixed(1),
                    count: product.rating.count,
                  })}
                </span>
              </div>
            )}

            {selectedVariant && (
              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-heading text-4xl uppercase tracking-[0.02em]">
                  {formatPrice(selectedVariant.priceRSD, currency)}
                </span>
                {selectedVariant.compareAtRSD && (
                  <span className="font-mono text-sm text-muted-foreground line-through">
                    {formatPrice(selectedVariant.compareAtRSD, currency)}
                  </span>
                )}
                {discount && (
                  <span className="bg-destructive px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest">
                    -{discount}%
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Variant picker */}
          <div className="border-b border-border p-6 md:p-10">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
              / {t("sizeLabel")}
            </p>
            <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-3">
              {product.variants.map((v) => {
                const isSelected = v.id === selectedVariantId;
                return (
                  <button
                    key={v.id}
                    type="button"
                    disabled={!v.inStock}
                    onClick={() => setSelectedVariantId(v.id)}
                    className={
                      "px-4 py-4 text-left transition disabled:opacity-30 " +
                      (isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-background hover:bg-card")
                    }
                  >
                    <p className="font-heading text-lg uppercase tracking-[0.02em]">
                      {v.label}
                    </p>
                    <p
                      className={
                        "mt-1 font-mono text-[11px] uppercase tracking-[0.2em] " +
                        (isSelected
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground")
                      }
                    >
                      {formatPrice(v.priceRSD, currency)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTAs */}
          <div className="border-b border-border p-6 md:p-10">
            <div className="grid gap-3">
              <Button
                onClick={handleAddToBag}
                className="w-full rounded-none border-2 border-primary bg-primary px-8 py-5 font-mono text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground"
              >
                {tCommon("addToBag")} →
              </Button>
              <Button
                variant="outline"
                className="w-full rounded-none border-2 px-8 py-5 font-mono text-sm font-bold uppercase tracking-[0.2em]"
              >
                ♡ {tCommon("addToWishlist")}
              </Button>
            </div>
          </div>

          {/* Trust strip */}
          <div className="border-b border-border">
            <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
              <TrustItem icon={<Truck className="size-4" />} text={t("shippingFreeOver")} />
              <TrustItem icon={<Undo2 className="size-4" />} text={t("returns14d")} />
              <TrustItem icon={<ShieldCheck className="size-4" />} text={t("certified")} />
            </div>
          </div>

          {/* Accordion */}
          <div className="p-6 md:p-10">
            <Accordion className="w-full">
              <AccordionItem value="desc">
                <AccordionTrigger className="font-mono text-xs uppercase tracking-[0.25em]">
                  / {t("description")}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="apply">
                <AccordionTrigger className="font-mono text-xs uppercase tracking-[0.25em]">
                  / {t("howToApply")}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {t("howToApplyText")}
                  <Link href="/care-instructions" className="underline underline-offset-4">
                    {t("howToApplyLink")}
                  </Link>
                  .
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="ingredients">
                <AccordionTrigger className="font-mono text-xs uppercase tracking-[0.25em]">
                  / {t("ingredients")}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {t("ingredientsText")}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="shipping">
                <AccordionTrigger className="font-mono text-xs uppercase tracking-[0.25em]">
                  / {t("shippingReturns")}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {t("shippingReturnsText")}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-border">
          <div className="mx-auto max-w-[1500px] px-6 py-16 md:px-10">
            <div className="mb-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                /related
              </p>
              <h2 className="mt-3 font-heading text-4xl uppercase leading-none tracking-[0.02em] md:text-6xl">
                {t("youMayLike")}
              </h2>
            </div>
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}

function TrustItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-3 bg-background p-5">
      <span className="text-primary">{icon}</span>
      <span className="font-mono text-[10px] uppercase leading-tight tracking-[0.2em]">
        {text}
      </span>
    </div>
  );
}
