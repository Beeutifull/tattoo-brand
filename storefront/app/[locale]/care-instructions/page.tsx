import { Check, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";

type Props = { params: Promise<{ locale: string }> };

export default async function CareInstructionsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("marketing");
  const dos = [t("do1"), t("do2"), t("do3"), t("do4"), t("do5")];
  const donts = [t("dont1"), t("dont2"), t("dont3"), t("dont4"), t("dont5")];

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:px-10">
      <PageHeader
        eyebrow={t("careEyebrow")}
        title={t("careTitle")}
        description={t("careDesc")}
        className="mb-12"
      />

      <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
        <section className="bg-background p-8">
          <h2 className="mb-6 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            / {t("careDo")}
          </h2>
          <ul className="space-y-4">
            {dos.map((d) => (
              <li key={d} className="flex items-start gap-3 text-sm leading-relaxed">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                {d}
              </li>
            ))}
          </ul>
        </section>
        <section className="bg-background p-8">
          <h2 className="mb-6 font-mono text-[10px] uppercase tracking-[0.3em] text-destructive">
            / {t("careDont")}
          </h2>
          <ul className="space-y-4">
            {donts.map((d) => (
              <li key={d} className="flex items-start gap-3 text-sm leading-relaxed">
                <X className="mt-0.5 size-4 shrink-0 text-destructive" />
                {d}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
