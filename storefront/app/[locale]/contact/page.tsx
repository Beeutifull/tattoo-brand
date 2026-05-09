import { Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { InstagramIcon } from "@/components/icons/instagram";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("marketing");
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:px-10">
      <PageHeader
        eyebrow={t("contactEyebrow")}
        title={t("contactTitle")}
        description={t("contactDesc")}
        className="mb-12"
      />

      <div className="grid gap-px border border-border bg-border md:grid-cols-[1fr_1.4fr]">
        <aside className="space-y-px bg-border">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-3 bg-background p-5 font-mono text-xs uppercase tracking-[0.25em] hover:bg-card"
          >
            <Mail className="size-4 text-primary" />
            {siteConfig.contact.email}
          </a>
          <a
            href={siteConfig.contact.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 bg-background p-5 font-mono text-xs uppercase tracking-[0.25em] hover:bg-card"
          >
            <InstagramIcon className="size-4 text-primary" />
            {t("contactDmIg")}
          </a>
        </aside>

        <form className="space-y-5 bg-background p-6 md:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t("contactName")} />
            <Field label={t("contactEmail")} type="email" />
          </div>
          <Field label={t("contactSubject")} />
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {t("contactMessage")}
            </span>
            <Textarea
              required
              rows={6}
              className="mt-2 rounded-none border-border bg-card font-mono text-xs"
            />
          </label>
          <Button
            type="submit"
            className="w-fit rounded-none border-2 border-primary bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
          >
            {t("contactSend")} →
          </Button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </span>
      <Input type={type} required className="mt-2 rounded-none border-border bg-card font-mono text-xs" />
    </label>
  );
}
