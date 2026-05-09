import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { accountNav } from "@/lib/site-config";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export default async function AccountLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Inner>{children}</Inner>;
}

function Inner({ children }: { children: React.ReactNode }) {
  const t = useTranslations("account");
  return (
    <div className="mx-auto max-w-[1500px] px-6 py-12 md:px-10">
      <div className="mb-10 border-b border-border pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          /account
        </p>
        <h1 className="mt-3 font-heading text-5xl uppercase leading-none tracking-[0.02em] md:text-7xl">
          {t("title")}
        </h1>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          {t("desc")}
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-[260px_1fr]">
        <nav className="border border-border">
          <ul>
            {accountNav.map((item, i) => (
              <li key={item.href} className="border-b border-border last:border-b-0">
                <Link
                  href={item.href}
                  className="flex items-baseline justify-between px-5 py-4 transition-colors hover:bg-card"
                >
                  <span className="font-heading text-xl uppercase tracking-[0.02em]">
                    {t(item.key)}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    /{String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="flex w-full items-baseline justify-between px-5 py-4 text-left text-muted-foreground transition-colors hover:bg-card hover:text-destructive"
              >
                <span className="font-heading text-xl uppercase tracking-[0.02em]">
                  {t("signOut")}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
                  →
                </span>
              </button>
            </li>
          </ul>
        </nav>
        <div>{children}</div>
      </div>
    </div>
  );
}
