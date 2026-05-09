import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ locale: string }> };

export default async function CustomPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("marketing");
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10">
      <span className="mb-4 inline-block border border-primary px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
        {t("customBadge")}
      </span>
      <PageHeader
        eyebrow={t("customEyebrow")}
        title={t("customTitle")}
        description={t("customDesc")}
        className="mb-10"
      />

      <div className="border-2 border-border bg-card p-12 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          {"// "}{t("customNote")}
        </p>
        <Button
          disabled
          className="mt-6 rounded-none border-2 border-border bg-card px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground"
        >
          {t("customCta")}
        </Button>
      </div>
    </div>
  );
}
