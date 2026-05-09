import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

type Props = { params: Promise<{ locale: string }> };

export default async function RegisterPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("auth");
  const tCheckout = useTranslations("checkout");
  return (
    <div className="mx-auto max-w-md px-6 py-20">
      <div className="border border-border">
        <div className="border-b border-border p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            /register
          </p>
          <h1 className="mt-3 font-heading text-4xl uppercase leading-none tracking-[0.02em]">
            {t("registerTitle")}
          </h1>
          <p className="mt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
            {t("registerDesc")}
          </p>
        </div>

        <form className="space-y-5 p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {tCheckout("firstName")}
              </span>
              <Input
                required
                className="mt-2 rounded-none border-border bg-card font-mono text-xs"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {tCheckout("lastName")}
              </span>
              <Input
                required
                className="mt-2 rounded-none border-border bg-card font-mono text-xs"
              />
            </label>
          </div>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {t("email")}
            </span>
            <Input
              type="email"
              autoComplete="email"
              required
              className="mt-2 rounded-none border-border bg-card font-mono text-xs"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {t("password")}
            </span>
            <Input
              type="password"
              autoComplete="new-password"
              required
              className="mt-2 rounded-none border-border bg-card font-mono text-xs"
            />
          </label>
          <label className="flex items-start gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            <Checkbox defaultChecked className="rounded-none" />
            {t("newsletterCheckbox")}
          </label>
          <Button
            type="submit"
            className="w-full rounded-none border-2 border-primary bg-primary py-5 font-mono text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground"
          >
            {t("createAccount")} →
          </Button>
        </form>

        <div className="border-t border-border p-6 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t("alreadyHave")}{" "}
          <Link href="/login" className="text-foreground underline underline-offset-8 hover:text-primary">
            {t("signIn")} →
          </Link>
        </div>
      </div>
    </div>
  );
}
