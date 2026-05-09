import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = { params: Promise<{ locale: string }> };

export default async function LoginPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("auth");
  return (
    <div className="mx-auto max-w-md px-6 py-20">
      <div className="border border-border">
        <div className="border-b border-border p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            /login
          </p>
          <h1 className="mt-3 font-heading text-4xl uppercase leading-none tracking-[0.02em]">
            {t("signInTitle")}
          </h1>
          <p className="mt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
            {t("signInDesc")}
          </p>
        </div>

        <form className="space-y-5 p-8">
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
              autoComplete="current-password"
              required
              className="mt-2 rounded-none border-border bg-card font-mono text-xs"
            />
          </label>
          <Button
            type="submit"
            className="w-full rounded-none border-2 border-primary bg-primary py-5 font-mono text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground"
          >
            {t("signIn")} →
          </Button>
        </form>

        <div className="flex items-center justify-between border-t border-border p-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            {t("forgot")}
          </Link>
          <Link href="/register" className="hover:text-foreground">
            {t("createAccount")} →
          </Link>
        </div>
      </div>
      <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {"// "}{t("guestNote")}
      </p>
    </div>
  );
}
