import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { ProductGrid } from "@/components/product/product-grid";
import { getProductsByCategory } from "@/lib/products-server";
import type { Product } from "@/types/product";

type Props = { params: Promise<{ locale: string }> };

export default async function SleevesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const items = await getProductsByCategory("sleeve");
  return <Content items={items} />;
}

function Content({ items }: { items: Product[] }) {
  const t = useTranslations("shop");
  const tNav = useTranslations("nav");
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <PageHeader
        eyebrow={`${tNav("shop")} · ${tNav("sleeves")}`}
        title={t("sleevesTitle")}
        description={t("sleevesDesc")}
        className="mb-12"
      />
      <ProductGrid products={items} />
    </div>
  );
}
