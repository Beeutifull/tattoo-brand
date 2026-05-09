import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ locale: string }> };

const artists = [
  { id: "01", name: "M. Petrović", location: "Beograd, RS", style: "Fine line · Folklor" },
  { id: "02", name: "Jana K.", location: "Zagreb, HR", style: "Botanički blackwork" },
  { id: "03", name: "Ana V.", location: "Berlin, DE", style: "Simetrija · Celestial" },
];

export default async function ArtistsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("marketing");
  return (
    <div className="mx-auto max-w-[1500px] px-6 py-16 md:px-10">
      <PageHeader
        eyebrow={t("artistsEyebrow")}
        title={t("artistsTitle")}
        description={t("artistsDesc")}
        className="mb-12"
      />

      <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
        {artists.map((a) => (
          <div key={a.id} className="bg-background p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
              /{a.id}
            </p>
            <h3 className="mt-4 font-heading text-3xl uppercase tracking-[0.02em]">
              {a.name}
            </h3>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {a.location}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em]">
              {a.style}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 border-2 border-primary p-10 md:p-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          /pitch
        </p>
        <h3 className="mt-3 font-heading text-3xl uppercase leading-none tracking-[0.02em] md:text-4xl">
          {t("artistsCtaTitle")}
        </h3>
        <p className="mt-4 max-w-md text-muted-foreground">{t("artistsCtaDesc")}</p>
        <Button
          render={<Link href="/contact" />}
          className="mt-6 rounded-none border-2 border-primary bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
        >
          {t("artistsCtaButton")} →
        </Button>
      </div>
    </div>
  );
}
