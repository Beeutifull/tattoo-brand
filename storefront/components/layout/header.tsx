import { User, Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { mainNav, siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { MobileNav } from "@/components/layout/mobile-nav";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { CurrencySwitcher } from "@/components/layout/currency-switcher";
import { SearchDialog } from "@/components/search/search-dialog";
import type { Product } from "@/types/product";

export function Header({ searchProducts }: { searchProducts: Product[] }) {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-40 w-full bg-background">
      <AnnouncementBar />
      <div className="border-b border-border">
        <div className="mx-auto grid max-w-[1500px] grid-cols-3 items-center px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="md:hidden">
              <MobileNav />
            </div>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground md:inline">
              /04 — drop live
            </span>
          </div>

          <div className="flex justify-center">
            <Link
              href="/"
              className="font-heading text-3xl uppercase leading-none tracking-[0.06em]"
            >
              {siteConfig.name}
              <sup className="ml-0.5 text-[10px]">™</sup>
            </Link>
          </div>

          <div className="flex items-center justify-end gap-1 font-mono text-[11px]">
            <CurrencySwitcher />
            <LocaleSwitcher />
            <SearchDialog products={searchProducts} />
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("wishlist")}
              render={<Link href="/account/wishlist" />}
            >
              <Heart className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("account")}
              render={<Link href="/account" />}
            >
              <User className="size-4" />
            </Button>
            <CartDrawer />
          </div>
        </div>
      </div>

      {/* Sub-nav */}
      <div className="hidden border-b border-border md:block">
        <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <div className="flex gap-6">
            {mainNav.slice(0, 6).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {t(item.key)}
              </Link>
            ))}
          </div>
          <div>SR · EN · RSD · EUR</div>
        </nav>
      </div>
    </header>
  );
}
