import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type Props = { params: Promise<{ locale: string }> };

export default async function AccountOverviewPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("account");
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
        /overview
      </p>
      <h2 className="mt-3 font-heading text-3xl uppercase tracking-[0.02em] md:text-4xl">
        {t("overviewWelcome")}
      </h2>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {t("overviewSubtitle")}
      </p>

      <div className="mt-8 grid gap-px bg-border md:grid-cols-2">
        <div className="bg-background p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            / {t("recentOrder")}
          </p>
          <p className="mt-3 text-sm">{t("noOrders")}</p>
          <Link
            href="/shop"
            className="mt-3 inline-block font-mono text-[11px] uppercase tracking-[0.25em] underline underline-offset-8"
          >
            {t("startShopping")} →
          </Link>
        </div>
        <div className="bg-background p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            / {t("defaultAddress")}
          </p>
          <p className="mt-3 text-sm">{t("noAddress")}</p>
          <Link
            href="/account/addresses"
            className="mt-3 inline-block font-mono text-[11px] uppercase tracking-[0.25em] underline underline-offset-8"
          >
            {t("addAddress")} →
          </Link>
        </div>
      </div>
    </div>
  );
}
