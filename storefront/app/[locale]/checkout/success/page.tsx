"use client";

import { use, useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useCurrency } from "@/lib/currency";
import { formatPrice } from "@/lib/format";
import { fetchOrder } from "@/lib/medusa-cart";

type Props = { params: Promise<{ locale: string }> };

type OrderItem = {
  id: string;
  title: string;
  variant_title?: string | null;
  quantity: number;
  unit_price: number;
  total: number;
};

type OrderSummary = {
  id: string;
  display_id: string | number;
  total: number;
  subtotal: number;
  shipping_total: number;
  items: OrderItem[];
};

export default function CheckoutSuccessPage({ params }: Props) {
  use(params);
  return (
    <Suspense>
      <SuccessInner />
    </Suspense>
  );
}

function SuccessInner() {
  const sp = useSearchParams();
  const orderId = sp.get("order");
  const t = useTranslations("checkout");
  const tOrders = useTranslations("orders");
  const tCommon = useTranslations("common");
  const { currency } = useCurrency();

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<OrderSummary | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!orderId) {
      setLoading(false);
      return;
    }
    fetchOrder(orderId).then((data) => {
      if (cancelled) return;
      if (data) {
        setOrder({
          id: data.id,
          display_id: (data as { display_id?: string | number }).display_id ?? data.id,
          total: Number((data as { total?: number }).total ?? 0),
          subtotal: Number((data as { item_total?: number }).item_total ?? 0),
          shipping_total: Number((data as { shipping_total?: number }).shipping_total ?? 0),
          items:
            (data as { items?: OrderItem[] }).items?.map((it) => ({
              id: it.id,
              title: it.title,
              variant_title: it.variant_title,
              quantity: it.quantity,
              unit_price: Number(it.unit_price ?? 0),
              total: Number(it.total ?? 0),
            })) ?? [],
        });
      }
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-[900px] px-6 py-32 text-center">
        <Loader2 className="mx-auto size-8 animate-spin text-muted-foreground" />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          {"// "}fetching order…
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[900px] px-6 py-20">
      <div className="border-2 border-primary p-12 text-center">
        <CheckCircle2 className="mx-auto size-12 text-primary" />
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          /confirmed
        </p>
        <h1 className="mt-3 font-heading text-5xl uppercase leading-[0.95] tracking-[0.02em] md:text-6xl">
          {t("successTitle")}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          {t("successDesc")}
        </p>
        {order && (
          <p className="mt-6 font-mono text-sm uppercase tracking-[0.2em]">
            <span className="text-muted-foreground">{tOrders("id")}: </span>
            <span className="font-bold">#{order.display_id}</span>
          </p>
        )}
      </div>

      {order && order.items.length > 0 && (
        <div className="mt-8 border border-border">
          <div className="border-b border-border p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
              /order-summary
            </p>
            <h2 className="mt-3 font-heading text-3xl uppercase leading-none tracking-[0.02em]">
              {tOrders("summaryTitle")}
            </h2>
          </div>
          <ul>
            {order.items.map((it) => (
              <li
                key={it.id}
                className="flex justify-between gap-4 border-b border-border p-5 last:border-b-0"
              >
                <div>
                  <p className="font-heading text-lg uppercase tracking-[0.02em]">
                    {it.title}
                  </p>
                  {it.variant_title && (
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      {it.variant_title} × {it.quantity}
                    </p>
                  )}
                </div>
                <p className="font-mono text-sm font-bold whitespace-nowrap">
                  {formatPrice(it.total, currency)}
                </p>
              </li>
            ))}
          </ul>
          <div className="space-y-2 border-b border-border px-6 py-4 font-mono text-xs uppercase tracking-[0.2em]">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{tCommon("subtotal")}</span>
              <span>{formatPrice(order.subtotal, currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{tCommon("shipping")}</span>
              <span>{formatPrice(order.shipping_total, currency)}</span>
            </div>
          </div>
          <div className="border-t-2 border-primary p-6">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                / {tCommon("total")}
              </span>
              <span className="font-heading text-3xl uppercase tracking-[0.02em]">
                {formatPrice(order.total, currency)}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 grid gap-3 md:grid-cols-2">
        <Button
          render={<Link href="/account/orders" />}
          className="rounded-none border-2 border-primary bg-primary px-8 py-5 font-mono text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground"
        >
          {t("successViewOrder")} →
        </Button>
        <Button
          render={<Link href="/shop" />}
          variant="outline"
          className="rounded-none border-2 px-8 py-5 font-mono text-sm font-bold uppercase tracking-[0.2em]"
        >
          {t("successKeepShopping")}
        </Button>
      </div>
    </div>
  );
}
