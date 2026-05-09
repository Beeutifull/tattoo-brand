"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCurrency } from "@/lib/currency";
import { formatPrice } from "@/lib/format";
import {
  useCartStore,
  useCartItemCount,
  useCartSubtotalRSD,
} from "@/lib/cart-store";

export function CartDrawer() {
  const [hydrated, setHydrated] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setHydrated(true), []);

  const itemCount = useCartItemCount();
  const subtotal = useCartSubtotalRSD();
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);

  const t = useTranslations();
  const { currency } = useCurrency();
  const displayCount = hydrated ? itemCount : 0;

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            aria-label={t("nav.openCart")}
          />
        }
      >
        <ShoppingBag className="size-4" />
        {displayCount > 0 && (
          <span className="absolute -right-1 -top-1 inline-flex size-4 items-center justify-center bg-primary font-mono text-[9px] font-bold text-primary-foreground">
            {displayCount}
          </span>
        )}
      </SheetTrigger>
      <SheetContent
        side="right"
        className="flex w-full flex-col border-l border-border bg-background p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="font-heading text-3xl uppercase leading-none tracking-[0.04em]">
            {"// "}{t("common.yourBag")}
          </SheetTitle>
          <SheetDescription className="font-mono text-[10px] uppercase tracking-[0.25em]">
            {displayCount} {displayCount === 1 ? "item" : "items"}
          </SheetDescription>
        </SheetHeader>

        {!hydrated || items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <ShoppingBag className="size-8 text-muted-foreground" />
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              {"// "}{t("cart.drawerEmpty")}
            </p>
            <Button
              render={<Link href="/shop" />}
              className="mt-2 rounded-none border-2 border-primary bg-primary font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
            >
              {t("common.browseShop")} →
            </Button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            <ul>
              {items.map((it) => (
                <li
                  key={it.variantId}
                  className="flex gap-3 border-b border-border px-6 py-4"
                >
                  <div className="relative size-20 shrink-0 overflow-hidden border border-border bg-card">
                    {it.image && (
                      <Image
                        src={it.image}
                        alt={it.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="font-heading text-lg uppercase leading-tight tracking-[0.02em]">
                          {it.title}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                          {it.variantLabel}
                        </p>
                      </div>
                      <p className="font-mono text-sm font-bold">
                        {formatPrice(it.unitPriceRSD * it.quantity, currency)}
                      </p>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center border border-border">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(it.variantId, it.quantity - 1)
                          }
                          aria-label="Decrease"
                          className="flex size-7 items-center justify-center hover:bg-card"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs">
                          {it.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(it.variantId, it.quantity + 1)
                          }
                          aria-label="Increase"
                          className="flex size-7 items-center justify-center hover:bg-card"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(it.variantId)}
                        aria-label="Remove"
                        className="flex size-7 items-center justify-center text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-3" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="border-t border-border px-6 py-5">
          <div className="mb-4 flex items-baseline justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              / SUBTOTAL
            </span>
            <span className="font-heading text-2xl uppercase tracking-[0.02em]">
              {formatPrice(hydrated ? subtotal : 0, currency)}
            </span>
          </div>
          <Button
            render={<Link href="/checkout" />}
            className="w-full rounded-none border-2 border-primary bg-primary font-mono text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground disabled:opacity-50"
            size="lg"
            disabled={!hydrated || items.length === 0}
          >
            {t("cart.checkout")} →
          </Button>
          <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            {"// "}{t("cart.secureNote")}
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
