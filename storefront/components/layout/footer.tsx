import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { InstagramIcon } from "@/components/icons/instagram";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { footerNav, siteConfig } from "@/lib/site-config";

export function Footer() {
  const t = useTranslations();
  return (
    <footer className="border-t border-border bg-background">
      {/* Newsletter */}
      <div className="border-b border-border">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:px-10">
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                /newsletter
              </p>
              <h2 className="mt-3 font-heading text-3xl uppercase leading-none tracking-[0.02em] md:text-4xl">
                {t("home.newsletterTitle")}
              </h2>
            </div>
            <form className="flex max-w-md gap-0 md:justify-self-end">
              <Input
                type="email"
                placeholder={t("footer.newsletterPlaceholder")}
                className="rounded-none border-border bg-transparent font-mono text-xs uppercase tracking-widest"
                required
              />
              <Button
                type="submit"
                className="rounded-none border-2 border-primary bg-primary font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
              >
                {t("footer.newsletter")} →
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Link grid */}
      <div className="mx-auto grid max-w-[1500px] grid-cols-2 px-6 py-12 md:grid-cols-4 md:px-10">
        <FooterColumn title={t("footer.shop")} items={footerNav.shop} />
        <FooterColumn title={t("footer.help")} items={footerNav.help} />
        <FooterColumn title={t("footer.brand")} items={footerNav.brand} />
        <FooterColumn title={t("footer.legal")} items={footerNav.legal} />
      </div>

      {/* Bottom row */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3 px-6 py-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:flex-row md:items-center md:justify-between md:px-10">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}™ ·{" "}
            {t("footer.rights")}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.contact.instagram}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
              aria-label="Instagram"
            >
              <InstagramIcon className="size-3.5" />
            </a>
            <a
              href={siteConfig.contact.tiktok}
              target="_blank"
              rel="noreferrer"
              className="font-bold transition-colors hover:text-foreground"
            >
              TT
            </a>
          </div>
          <p>{t("footer.tagline")}</p>
        </div>
      </div>

      {/* Demo content marker — REMOVE BEFORE LAUNCH */}
      <div className="border-t border-destructive/40 bg-destructive/10">
        <div className="mx-auto max-w-[1500px] px-6 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-destructive md:px-10">
          {"// "}sample content — replace product images, copy and brand name
          before launch · cleanup script: backend/scripts/cleanup-dummy.ts
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: readonly { key: string; href: string }[];
}) {
  const t = useTranslations("footer.links");
  return (
    <div className="border-r border-border px-2 py-4 last:border-r-0 md:px-6">
      <h3 className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-foreground">
        / {title}
      </h3>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t(item.key)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
