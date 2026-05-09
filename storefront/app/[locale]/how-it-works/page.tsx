import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";

type Props = { params: Promise<{ locale: string }> };

export default async function HowItWorksPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("marketing");
  const tHome = useTranslations("home");
  const steps = [
    { n: "01", title: tHome("step1Title"), body: t("step1") },
    { n: "02", title: tHome("step2Title"), body: t("step2") },
    { n: "03", title: tHome("step3Title"), body: t("step3") },
  ];

  return (
    <div className="mx-auto max-w-[1500px] px-6 py-16 md:px-10">
      <PageHeader
        eyebrow={t("howItWorksEyebrow")}
        title={t("howItWorksTitle")}
        description={t("howItWorksDesc")}
        className="mb-16"
      />

      <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
        {steps.map((s) => (
          <div key={s.n} className="bg-background p-10">
            <p className="font-mono text-sm text-primary">{s.n}.</p>
            <h3 className="mt-4 font-heading text-4xl uppercase tracking-[0.02em]">
              {s.title}
            </h3>
            <p className="mt-4 font-mono text-xs uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
              {s.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 border-2 border-primary p-10 md:p-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          /full-guide
        </p>
        <h3 className="mt-3 font-heading text-3xl uppercase leading-none tracking-[0.02em] md:text-4xl">
          {t("fullGuideTitle")}
        </h3>
        <p className="mt-4 max-w-md text-muted-foreground">{t("fullGuideDesc")}</p>
        <Button
          render={<Link href="/care-instructions" />}
          className="mt-6 rounded-none border-2 border-primary bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
        >
          {t("fullGuideCta")} →
        </Button>
      </div>
    </div>
  );
}
