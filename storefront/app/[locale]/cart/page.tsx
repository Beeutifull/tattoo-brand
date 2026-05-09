"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useCurrency } from "@/lib/currency";
import { formatPrice } from "@/lib/format";
import { useCartStore, useCartSubtotalRSD } from "@/lib/cart-store";

type Props = { params: Promise<{ locale: string }> };

export default function CartPage({ params }: Props) {
  use(params);
  const [hydrated, setHydrated] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setHydrated(true), []);

  const t = useTranslations("cart");
  const tCommon = useTranslations("common");
  const { currency } = useCurrency();

  const items = useCartStore((s) => s.items);
  const subtotal = useCartSubtotalRSD();
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);

  if (!hydrated || items.length === 0) {
    return (
      <div className="mx-auto max-w-[900px] px-6 py-32 text-center">
        <ShoppingBag className="mx-auto size-10 text-muted-foreground" />
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          /empty
        </p>
        <h1 className="mt-3 font-heading text-5xl uppercase leading-[0.95] tracking-[0.02em] md:text-7xl">
          {t("empty")}
        </h1>
        <p className="mt-4 text-muted-foreground">{t("emptyDesc")}</p>
        <Button
          render={<Link href="/shop" />}
          className="mt-8 rounded-none border-2 border-primary bg-primary px-8 py-4 font-mono text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground"
        >
          {tCommon("shopNow")} →
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1500px] px-6 py-12 md:px-10">
      <div className="mb-10 border-b border-border pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          /your-bag
        </p>
        <h1 className="mt-3 font-heading text-5xl uppercase leading-none tracking-[0.02em] md:text-7xl">
          {t("title")}
        </h1>
      </div>

      <div className="grid gap-12 md:grid-cols-[1fr_400px]">
        <div className="border border-border">
          <ul>
            {items.map((it, i) => (
              <li
                key={it.variantId}
                className="grid gap-4 border-b border-border p-5 last:border-b-0 md:grid-cols-[100px_1fr]"
              >
                <div className="relative aspect-square overflow-hidden border border-border bg-card">
                  {it.image && (
                    <Image
                      src={it.image}
                      alt={it.title}
                      fill
                      sizes="100px"
                      className="object-cover"
                    />
                  )}
                  <span className="absolute left-1.5 top-1.5 border border-primary px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-primary">
                    /{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-col">
                  <div className="flex justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-2xl uppercase tracking-[0.02em]">
                        {it.title}
                      </h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                        {it.variantLabel}
                      </p>
                    </div>
                    <p className="font-mono text-sm font-bold whitespace-nowrap">
                      {formatPrice(it.unitPriceRSD * it.quantity, currency)}
                    </p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center border border-border">
                      <button
                        type="button"
                        onClick={() => updateQuantity(it.variantId, it.quantity - 1)}
                        aria-label="Decrease"
                        className="flex size-9 items-center justify-center hover:bg-card"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="w-9 text-center font-mono text-xs">{it.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(it.variantId, it.quantity + 1)}
                        aria-label="Increase"
                        className="flex size-9 items-center justify-center hover:bg-card"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(it.variantId)}
                      className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="inline size-3" /> Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="border border-border md:sticky md:top-32 md:h-fit">
          <div className="border-b border-border p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
              /summary
            </p>
            <h2 className="mt-3 font-heading text-3xl uppercase leading-none tracking-[0.02em]">
              {t("summaryTitle")}
            </h2>
          </div>
          <div className="space-y-3 border-b border-border p-6 font-mono text-xs uppercase tracking-[0.2em]">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{tCommon("subtotal")}</span>
              <span>{formatPrice(subtotal, currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{tCommon("shipping")}</span>
              <span className="text-muted-foreground">{t("shippingNote")}</span>
            </div>
            <p className="text-[10px] text-muted-foreground">{t("vatNote")}</p>
          </div>
          <div className="border-b border-border p-6">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                / {tCommon("total")}
              </span>
              <span className="font-heading text-3xl uppercase tracking-[0.02em]">
                {formatPrice(subtotal, currency)}
              </span>
            </div>
          </div>
          <div className="p-6">
            <Button
              render={<Link href="/checkout" />}
              className="w-full rounded-none border-2 border-primary bg-primary px-8 py-5 font-mono text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground"
            >
              {t("checkout")} →
            </Button>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              {"// "}{t("secureNote")}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
