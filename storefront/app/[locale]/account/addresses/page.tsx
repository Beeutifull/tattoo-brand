import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ locale: string }> };

export default async function AddressesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("account");
  return (
    <div>
      <div className="flex items-end justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            /addresses
          </p>
          <h2 className="mt-3 font-heading text-3xl uppercase tracking-[0.02em] md:text-4xl">
            {t("addressesTitle")}
          </h2>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {t("addressesDesc")}
          </p>
        </div>
        <Button className="rounded-none border-2 border-primary bg-primary px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground">
          {t("addAddress")} +
        </Button>
      </div>

      <div className="mt-8 border border-border p-12 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          {"// "}{t("noAddress")}
        </p>
      </div>
    </div>
  );
}
