import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";

type Props = { params: Promise<{ locale: string }> };

export default async function ReturnsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("returnsPage");
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10">
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} description={t("desc")} className="mb-12" />
      <div className="space-y-8">
        <Section title={t("eligibilityTitle")} body={t("eligibilityText")} />
        <Section title={t("finalSaleTitle")} body={t("finalSaleText")} />
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
            / {t("howTitle")}
          </h3>
          <ol className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li>
              <span className="font-mono text-primary">01.</span> {t("step1")}
            </li>
            <li>
              <span className="font-mono text-primary">02.</span> {t("step2")}
            </li>
            <li>
              <span className="font-mono text-primary">03.</span> {t("step3")}
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
        / {title}
      </h3>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}
