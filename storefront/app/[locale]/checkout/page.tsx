"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import { Banknote } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCurrency } from "@/lib/currency";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";
import { useCartStore, useCartSubtotalRSD } from "@/lib/cart-store";
import { placeOrder } from "@/lib/medusa-cart";
import { toast } from "sonner";
import type { CourierKey, ShippingAddress } from "@/lib/orders-store";

const COURIER_NAME: Record<CourierKey, string> = {
  bex: "BexExpress",
  dex: "D Express",
  post: "Post Express",
};

type Props = { params: Promise<{ locale: string }> };

export default function CheckoutPage({ params }: Props) {
  use(params);
  const [hydrated, setHydrated] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setHydrated(true), []);

  const t = useTranslations("checkout");
  const tCommon = useTranslations("common");
  const { currency } = useCurrency();
  const router = useRouter();

  const items = useCartStore((s) => s.items);
  const subtotal = useCartSubtotalRSD();
  const clearCart = useCartStore((s) => s.clear);

  const [form, setForm] = useState<ShippingAddress>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address1: "",
    postcode: "",
    city: "",
  });
  const [courier, setCourier] = useState<CourierKey>("bex");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const total = subtotal;
  const canSubmit =
    hydrated &&
    items.length > 0 &&
    form.firstName.trim() &&
    form.lastName.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.address1.trim() &&
    form.city.trim() &&
    !submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    try {
      const result = await placeOrder({
        items: items.map((it) => ({
          variantId: it.variantId,
          quantity: it.quantity,
        })),
        address: form,
        courierName: COURIER_NAME[courier],
        note: note.trim() || undefined,
      });
      clearCart();
      router.push(`/checkout/success?order=${result.orderId}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Greska pri slanju porudzbine.";
      toast.error("Porudzbina nije prihvacena", { description: message });
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Top brand bar */}
      <div className="border-b border-border">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-5 md:px-10">
          <Link
            href="/"
            className="font-heading text-3xl uppercase leading-none tracking-[0.06em]"
          >
            {siteConfig.name}
            <sup className="ml-0.5 text-[10px]">™</sup>
          </Link>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            /checkout
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-[1500px] grid-cols-1 md:grid-cols-[1.4fr_1fr]"
      >
        {/* Form */}
        <div className="md:border-r md:border-border">
          <Section title={t("contactTitle")} num="01">
            <div className="grid gap-4">
              <Field
                label={t("email")}
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                type="email"
                autoComplete="email"
              />
              <Field
                label={t("phone")}
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v })}
                type="tel"
                autoComplete="tel"
                hint={t("phoneHelp")}
              />
            </div>
          </Section>

          <Section title={t("addressTitle")} num="02">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label={t("firstName")}
                value={form.firstName}
                onChange={(v) => setForm({ ...form, firstName: v })}
              />
              <Field
                label={t("lastName")}
                value={form.lastName}
                onChange={(v) => setForm({ ...form, lastName: v })}
              />
            </div>
            <div className="mt-4">
              <Field
                label={t("address1")}
                value={form.address1}
                onChange={(v) => setForm({ ...form, address1: v })}
              />
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <Field
                label={t("postcode")}
                value={form.postcode}
                onChange={(v) => setForm({ ...form, postcode: v })}
              />
              <div className="sm:col-span-2">
                <Field
                  label={t("city")}
                  value={form.city}
                  onChange={(v) => setForm({ ...form, city: v })}
                />
              </div>
            </div>
          </Section>

          <Section title={t("shippingTitle")} num="03">
            <div className="grid gap-px bg-border">
              <CourierOption
                value="bex"
                label={t("courierBex")}
                checked={courier === "bex"}
                onSelect={() => setCourier("bex")}
              />
              <CourierOption
                value="dex"
                label={t("courierDex")}
                checked={courier === "dex"}
                onSelect={() => setCourier("dex")}
              />
              <CourierOption
                value="post"
                label={t("courierPost")}
                checked={courier === "post"}
                onSelect={() => setCourier("post")}
              />
            </div>
          </Section>

          <Section title={t("paymentTitle")} num="04">
            <div className="border-2 border-primary p-5">
              <div className="flex items-start gap-3">
                <Banknote className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <span className="bg-primary px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                    {t("codBadge")}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed">{t("codDesc")}</p>
                </div>
              </div>
            </div>
          </Section>

          <Section title={t("noteTitle")} num="05" last>
            <Textarea
              rows={3}
              placeholder={t("noteHelp")}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="rounded-none border-border bg-card font-mono text-xs"
            />
          </Section>
        </div>

        {/* Summary */}
        <aside className="md:sticky md:top-32 md:h-fit">
          <div className="border-b border-border p-6 md:p-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
              /summary
            </p>
            <h2 className="mt-3 font-heading text-3xl uppercase leading-none tracking-[0.02em]">
              {t("summaryTitle")}
            </h2>
          </div>

          {hydrated && items.length > 0 && (
            <ul>
              {items.map((it) => (
                <li
                  key={it.variantId}
                  className="flex gap-3 border-b border-border p-5"
                >
                  <div className="relative size-14 shrink-0 overflow-hidden border border-border bg-card">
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
                  <div className="flex flex-1 justify-between gap-2">
                    <div>
                      <p className="font-heading text-base uppercase tracking-[0.02em]">
                        {it.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                        {it.variantLabel} × {it.quantity}
                      </p>
                    </div>
                    <p className="font-mono text-xs font-bold whitespace-nowrap">
                      {formatPrice(it.unitPriceRSD * it.quantity, currency)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="space-y-2 border-b border-border p-6 font-mono text-xs uppercase tracking-[0.2em] md:p-10">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{tCommon("subtotal")}</span>
              <span>{formatPrice(subtotal, currency)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>{tCommon("shipping")}</span>
              <span>—</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>{tCommon("vatIncluded")}</span>
              <span>—</span>
            </div>
          </div>

          <div className="border-b-2 border-primary p-6 md:p-10">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                / {tCommon("total")}
              </span>
              <span className="font-heading text-3xl uppercase tracking-[0.02em]">
                {formatPrice(total, currency)}
              </span>
            </div>
          </div>

          <div className="p-6 md:p-10">
            <Button
              type="submit"
              disabled={!canSubmit}
              className="w-full rounded-none border-2 border-primary bg-primary px-8 py-5 font-mono text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground disabled:opacity-40"
            >
              {t("place")} → {formatPrice(total, currency)}
            </Button>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Section({
  num,
  title,
  children,
  last = false,
}: {
  num: string;
  title: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <section className={last ? "p-6 md:p-10" : "border-b border-border p-6 md:p-10"}>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
        /{num}
      </p>
      <h2 className="mb-6 font-heading text-2xl uppercase tracking-[0.02em] md:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </span>
      <Input
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        className="mt-2 rounded-none border-border bg-card font-mono text-xs uppercase tracking-widest"
      />
      {hint && (
        <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {hint}
        </span>
      )}
    </label>
  );
}

function CourierOption({
  value,
  label,
  checked,
  onSelect,
}: {
  value: string;
  label: string;
  checked: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={
        "flex items-center gap-3 px-5 py-4 text-left font-mono text-xs uppercase tracking-[0.2em] transition " +
        (checked ? "bg-primary text-primary-foreground" : "bg-background hover:bg-card")
      }
    >
      <span
        className={
          "inline-flex size-4 shrink-0 items-center justify-center border-2 " +
          (checked ? "border-primary-foreground" : "border-border")
        }
      >
        {checked && (
          <span className="size-1.5 bg-primary-foreground" data-value={value} />
        )}
      </span>
      <span className="font-bold">{label}</span>
    </button>
  );
}
