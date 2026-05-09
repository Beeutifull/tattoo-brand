"use client";

import { use, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useCurrency } from "@/lib/currency";
import { formatPrice } from "@/lib/format";
import { useOrdersStore, type OrderStatus } from "@/lib/orders-store";

type Props = { params: Promise<{ locale: string }> };

export default function OrdersPage({ params }: Props) {
  use(params);
  const [hydrated, setHydrated] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setHydrated(true), []);

  const t = useTranslations("account");
  const tOrders = useTranslations("orders");
  const tCommon = useTranslations("common");
  const { currency } = useCurrency();

  const orders = useOrdersStore((s) => s.orders);

  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
        /orders
      </p>
      <h2 className="mt-3 font-heading text-3xl uppercase tracking-[0.02em] md:text-4xl">
        {t("ordersTitle")}
      </h2>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {t("ordersDesc")}
      </p>

      {hydrated && orders.length === 0 ? (
        <div className="mt-8 border border-border p-12 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            {"// "}{t("noOrders")}
          </p>
          <Button
            render={<Link href="/shop" />}
            className="mt-6 rounded-none border-2 border-primary bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
          >
            {tCommon("browseShop")} →
          </Button>
        </div>
      ) : hydrated ? (
        <div className="mt-8 border border-border">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_auto] gap-4 border-b border-border px-5 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            <span>{tOrders("id")}</span>
            <span>{tOrders("placedOn")}</span>
            <span>{tOrders("status")}</span>
            <span>{tCommon("total")}</span>
            <span />
          </div>
          {orders.map((o) => (
            <div
              key={o.id}
              className="grid grid-cols-[1.5fr_1fr_1fr_1fr_auto] items-center gap-4 border-b border-border px-5 py-4 last:border-b-0 hover:bg-card"
            >
              <span className="font-mono text-xs">{o.id}</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {new Date(o.placedAt).toLocaleDateString()}
              </span>
              <StatusBadge status={o.status} />
              <span className="font-mono text-xs font-bold">
                {formatPrice(o.totalRSD, currency)}
              </span>
              <Link
                href={`/account/orders/${o.id}`}
                className="font-mono text-[10px] uppercase tracking-[0.25em] underline underline-offset-4 hover:text-primary"
              >
                {tOrders("viewDetails")} →
              </Link>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const t = useTranslations("orders");
  const labels: Record<OrderStatus, string> = {
    pending: t("statusPending"),
    packed: t("statusPacked"),
    shipped: t("statusShipped"),
    delivered: t("statusDelivered"),
    cancelled: t("statusCancelled"),
  };
  const isAccent = status === "shipped" || status === "delivered";
  return (
    <span
      className={
        "inline-block w-fit border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest " +
        (status === "cancelled"
          ? "border-destructive bg-destructive/20 text-destructive"
          : isAccent
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-card text-foreground")
      }
    >
      {labels[status]}
    </span>
  );
}
