"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useCurrency } from "@/lib/currency";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";

export function SearchDialog({ products }: { products: Product[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const t = useTranslations("nav");
  const { currency } = useCurrency();
  const inputRef = useRef<HTMLInputElement>(null);

  // Cmd+K to open
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.artist?.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q)),
      )
      .slice(0, 12);
  }, [query, products]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="ghost" size="icon" aria-label={t("openMenu")} />
        }
      >
        <Search className="size-4" />
      </DialogTrigger>
      <DialogContent
        className="rounded-none border-2 border-primary bg-background p-0 sm:max-w-xl"
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">Search</DialogTitle>
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <Search className="size-4 text-primary" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pretraga proizvoda…"
            className="flex-1 bg-transparent font-mono text-sm uppercase tracking-[0.15em] outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {results.length === 0 ? (
            <p className="px-5 py-8 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              {"// "}nema rezultata
            </p>
          ) : (
            <ul>
              {results.map((p, i) => (
                <li key={p.id} className="border-b border-border last:border-b-0">
                  <Link
                    href={`/products/${p.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 px-5 py-3 hover:bg-card"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                      /{String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="relative size-12 shrink-0 overflow-hidden border border-border bg-card">
                      {p.images[0] && (
                        <Image
                          src={p.images[0].src}
                          alt={p.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex flex-1 items-baseline justify-between gap-2">
                      <div>
                        <p className="font-heading text-lg uppercase tracking-[0.02em]">
                          {p.title}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                          /{p.category}
                          {p.artist && ` · ${p.artist}`}
                        </p>
                      </div>
                      <p className="font-mono text-xs font-bold whitespace-nowrap">
                        {formatPrice(p.variants[0]?.priceRSD ?? 0, currency)}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-border px-5 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {"// "}⌘K to open · ESC to close · {results.length} results
        </div>
      </DialogContent>
    </Dialog>
  );
}
