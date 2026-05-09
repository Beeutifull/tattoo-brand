import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";

type Props = { params: Promise<{ locale: string }> };

export default async function ResponsiblePersonPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("legal");
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10">
      <PageHeader
        eyebrow={t("rpEyebrow")}
        title={t("rpTitle")}
        description={t("rpDesc")}
        className="mb-12"
      />
      <div className="space-y-8 text-base leading-relaxed text-muted-foreground">
        <p>{t("rpIntro")}</p>
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
            / {t("rpResponsibleTitle")}
          </h3>
          <p className="mt-3" style={{ whiteSpace: "pre-line" }}>
            {t("rpResponsibleText")}
          </p>
        </div>
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
            / {t("rpReportTitle")}
          </h3>
          <p className="mt-3">{t("rpReportText")}</p>
        </div>
      </div>
    </div>
  );
}
