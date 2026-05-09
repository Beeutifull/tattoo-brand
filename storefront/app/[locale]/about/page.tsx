import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";

type Props = { params: Promise<{ locale: string }> };

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("marketing");
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10">
      <PageHeader eyebrow={t("aboutEyebrow")} title={t("aboutTitle")} className="mb-12" />
      <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
        <p>{t("aboutP1")}</p>
        <p>{t("aboutP2")}</p>
        <p>{t("aboutP3")}</p>
      </div>
    </div>
  );
}
