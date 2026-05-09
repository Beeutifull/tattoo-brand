"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useConsentStore } from "@/lib/consent-store";

export function CookieBanner() {
  const [hydrated, setHydrated] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  const decided = useConsentStore((s) => s.decided);
  const acceptAll = useConsentStore((s) => s.acceptAll);
  const rejectAll = useConsentStore((s) => s.rejectAll);
  const setConsent = useConsentStore((s) => s.setConsent);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setHydrated(true), []);

  const t = useTranslations("consent");

  if (!hydrated || decided) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto max-w-3xl border-2 border-primary bg-background p-5 shadow-2xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          /cookies
        </p>
        <h2 className="mt-2 font-heading text-2xl uppercase leading-none tracking-[0.02em]">
          {t("title")}
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          {t("body")}{" "}
          <Link href="/cookies" className="underline underline-offset-4 hover:text-foreground">
            {t("moreInfo")}
          </Link>
          .
        </p>

        {customizing && (
          <div className="mt-4 grid gap-px border border-border bg-border">
            <Row title={t("necessary")} desc={t("necessaryDesc")} disabled checked />
            <Row
              title={t("analytics")}
              desc={t("analyticsDesc")}
              checked={analytics}
              onChange={setAnalytics}
            />
            <Row
              title={t("marketing")}
              desc={t("marketingDesc")}
              checked={marketing}
              onChange={setMarketing}
            />
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {customizing ? (
            <Button
              onClick={() => setConsent({ analytics, marketing })}
              className="rounded-none border-2 border-primary bg-primary px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
            >
              {t("save")} →
            </Button>
          ) : (
            <Button
              onClick={acceptAll}
              className="rounded-none border-2 border-primary bg-primary px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
            >
              {t("acceptAll")}
            </Button>
          )}
          <Button
            variant="outline"
            onClick={rejectAll}
            className="rounded-none border-2 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em]"
          >
            {t("rejectAll")}
          </Button>
          {!customizing && (
            <button
              type="button"
              onClick={() => setCustomizing(true)}
              className="ml-auto font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground"
            >
              {t("customize")} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({
  title,
  desc,
  checked,
  onChange,
  disabled = false,
}: {
  title: string;
  desc: string;
  checked: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label className="flex items-start gap-3 bg-background p-4">
      <Checkbox
        checked={checked}
        disabled={disabled}
        onCheckedChange={(v) => onChange?.(Boolean(v))}
        className="rounded-none"
      />
      <div>
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.25em]">
          {title}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
      </div>
    </label>
  );
}
