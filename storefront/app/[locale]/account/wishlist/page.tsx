import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ locale: string }> };

export default async function WishlistPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("account");
  const tCommon = useTranslations("common");
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
        /wishlist
      </p>
      <h2 className="mt-3 font-heading text-3xl uppercase tracking-[0.02em] md:text-4xl">
        {t("wishlistTitle")}
      </h2>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {t("wishlistDesc")}
      </p>

      <div className="mt-8 flex flex-col items-center border border-border p-12 text-center">
        <Heart className="size-8 text-muted-foreground" />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          {"// "}{t("wishlistEmpty")}
        </p>
        <Button
          render={<Link href="/shop" />}
          className="mt-6 rounded-none border-2 border-primary bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
        >
          {tCommon("browseShop")} →
        </Button>
      </div>
    </div>
  );
}
