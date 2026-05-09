import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";

type Props = { params: Promise<{ locale: string }> };

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("legal");
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10">
      <PageHeader
        eyebrow={t("privacyEyebrow")}
        title={t("privacyTitle")}
        description={t("lastUpdated")}
        className="mb-12"
      />
      <div className="space-y-8 text-base leading-relaxed text-muted-foreground">
        <p>{t("privacyIntro")}</p>
        <Section title={t("privacyCollect")} body={t("privacyCollectText")} />
        <Section title={t("privacyRights")} body={t("privacyRightsText")} />
        <Section title={t("privacyContact")} body={t("privacyContactText")} />
        <p className="font-mono text-[10px] uppercase tracking-[0.25em]">{t("privacyTbd")}</p>
      </div>
    </div>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">/ {title}</h3>
      <p className="mt-3">{body}</p>
    </div>
  );
}
