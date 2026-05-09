import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";

type Props = { params: Promise<{ locale: string }> };

export default async function ShippingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("shippingPage");
  const rows = [
    { courier: t("bex"), time: t("bexTime"), cost: t("bexCost") },
    { courier: t("dex"), time: t("dexTime"), cost: t("dexCost") },
    { courier: t("post"), time: t("postTime"), cost: t("postCost") },
  ];
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:px-10">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("desc")}
        className="mb-12"
      />

      <div className="border border-border">
        <div className="grid grid-cols-3 gap-4 border-b border-border px-5 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>{t("headerCourier")}</span>
          <span>{t("headerTime")}</span>
          <span>{t("headerCost")}</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.courier}
            className="grid grid-cols-3 gap-4 border-b border-border px-5 py-4 last:border-b-0"
          >
            <span className="font-heading text-lg uppercase tracking-[0.02em]">
              {r.courier}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {r.time}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
              {r.cost}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
        {"// "}{t("codNote")}
      </p>
    </div>
  );
}
