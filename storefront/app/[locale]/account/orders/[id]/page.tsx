"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCurrency } from "@/lib/currency";
import { formatPrice } from "@/lib/format";
import { useOrdersStore, type OrderStatus } from "@/lib/orders-store";

type Props = { params: Promise<{ id: string; locale: string }> };

export default function OrderDetailPage({ params }: Props) {
  const { id } = use(params);

  const [hydrated, setHydrated] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setHydrated(true), []);

  const t = useTranslations("orders");
  const tCommon = useTranslations("common");
  const tCheckout = useTranslations("checkout");
  const { currency } = useCurrency();

  const order = useOrdersStore((s) => s.orders.find((o) => o.id === id));

  if (!hydrated) {
    return (
      <div>
        <h2 className="text-xl font-semibold">{t("id")}</h2>
      </div>
    );
  }

  if (!order) {
    return (
      <div>
        <Link
          href="/account/orders"
          className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-3" />
          {t("backToOrders")}
        </Link>
        <p className="rounded-lg border bg-muted/30 p-6 text-sm text-muted-foreground">
          {tCommon("loading")}
        </p>
      </div>
    );
  }

  const courierLabel: Record<typeof order.courier, string> = {
    bex: tCheckout("courierBex"),
    dex: tCheckout("courierDex"),
    post: tCheckout("courierPost"),
  };

  return (
    <div>
      <Link
        href="/account/orders"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-3" />
        {t("backToOrders")}
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            {t("id")}
          </p>
          <h2 className="font-mono text-xl font-semibold">{order.id}</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {t("placedOn")} · {new Date(order.placedAt).toLocaleString()}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <Separator className="my-6" />

      <section>
        <h3 className="mb-3 text-sm font-semibold">{t("items")}</h3>
        <ul className="divide-y rounded-lg border">
          {order.items.map((it) => (
            <li key={it.variantId} className="flex gap-3 p-3">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-muted">
                {it.image && (
                  <Image
                    src={it.image}
                    alt={it.title}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="flex flex-1 justify-between gap-2 text-sm">
                <div>
                  <p className="font-medium">{it.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {it.variantLabel} × {it.quantity}
                  </p>
                </div>
                <p className="font-medium">
                  {formatPrice(it.unitPriceRSD * it.quantity, currency)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className="rounded-lg border p-4">
          <h3 className="mb-2 text-sm font-semibold">{t("shippingAddress")}</h3>
          <div className="text-sm text-muted-foreground">
            <p>
              {order.address.firstName} {order.address.lastName}
            </p>
            <p>{order.address.address1}</p>
            <p>
              {order.address.postcode} {order.address.city}
            </p>
            <p>{order.address.phone}</p>
            <p>{order.address.email}</p>
          </div>
        </section>
        <section className="rounded-lg border p-4">
          <h3 className="mb-2 text-sm font-semibold">{t("shippingMethod")}</h3>
          <p className="text-sm text-muted-foreground">
            {courierLabel[order.courier]}
          </p>
          <h3 className="mt-4 mb-2 text-sm font-semibold">{t("paymentMethod")}</h3>
          <p className="text-sm text-muted-foreground">
            {tCheckout("codBadge")}
          </p>
          {order.note && (
            <>
              <h3 className="mt-4 mb-2 text-sm font-semibold">{t("note")}</h3>
              <p className="text-sm text-muted-foreground">{order.note}</p>
            </>
          )}
        </section>
      </div>

      <Separator className="my-6" />

      <div className="flex justify-between text-base font-semibold">
        <span>{tCommon("total")}</span>
        <span>{formatPrice(order.totalRSD, currency)}</span>
      </div>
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
  const variant: Record<OrderStatus, "secondary" | "default" | "destructive"> =
    {
      pending: "secondary",
      packed: "secondary",
      shipped: "default",
      delivered: "default",
      cancelled: "destructive",
    };
  return <Badge variant={variant[status]}>{labels[status]}</Badge>;
}
