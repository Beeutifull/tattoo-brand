import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

type Props = { params: Promise<{ locale: string }> };

export default async function SettingsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("account");
  const tCommon = useTranslations("common");
  const tCheckout = useTranslations("checkout");
  return (
    <div className="space-y-12">
      <section>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          /profile
        </p>
        <h2 className="mt-3 font-heading text-3xl uppercase tracking-[0.02em] md:text-4xl">
          {t("settingsProfile")}
        </h2>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {t("settingsProfileDesc")}
        </p>
        <form className="mt-6 grid max-w-md gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={tCheckout("firstName")} />
            <Field label={tCheckout("lastName")} />
          </div>
          <Field label={tCheckout("email")} type="email" />
          <Button className="w-fit rounded-none border-2 border-primary bg-primary px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground">
            {tCommon("save")} →
          </Button>
        </form>
      </section>

      <div className="border-t border-border" />

      <section>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          /marketing
        </p>
        <h2 className="mt-3 font-heading text-3xl uppercase tracking-[0.02em] md:text-4xl">
          {t("settingsMarketing")}
        </h2>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {t("settingsMarketingDesc")}
        </p>
        <div className="mt-6 grid gap-px bg-border md:grid-cols-2">
          <ToggleRow
            title={t("newDrops")}
            desc={t("newDropsDesc")}
            defaultChecked
          />
          <ToggleRow title={t("saleAlerts")} desc={t("saleAlertsDesc")} />
        </div>
      </section>

      <div className="border-t border-border" />

      <section>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-destructive">
          /danger-zone
        </p>
        <h2 className="mt-3 font-heading text-3xl uppercase tracking-[0.02em] text-destructive md:text-4xl">
          {t("settingsDanger")}
        </h2>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {t("settingsDangerDesc")}
        </p>
        <Button
          variant="destructive"
          className="mt-6 rounded-none border-2 border-destructive bg-destructive/10 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-destructive"
        >
          {t("deleteAccount")} →
        </Button>
      </section>
    </div>
  );
}

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </span>
      <Input
        type={type}
        className="mt-2 rounded-none border-border bg-card font-mono text-xs"
      />
    </label>
  );
}

function ToggleRow({
  title,
  desc,
  defaultChecked = false,
}: {
  title: string;
  desc: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-start gap-3 bg-background p-5">
      <Checkbox defaultChecked={defaultChecked} className="rounded-none" />
      <div>
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.25em]">
          {title}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
      </div>
    </label>
  );
}
