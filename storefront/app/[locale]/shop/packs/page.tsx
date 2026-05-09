import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { ProductGrid } from "@/components/product/product-grid";
import { getProductsByCategory } from "@/lib/products-server";
import type { Product } from "@/types/product";

type Props = { params: Promise<{ locale: string }> };

export default async function PacksPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [packs, mystery] = await Promise.all([
    getProductsByCategory("pack"),
    getProductsByCategory("mystery"),
  ]);
  return <Content items={[...packs, ...mystery]} />;
}

function Content({ items }: { items: Product[] }) {
  const t = useTranslations("shop");
  const tNav = useTranslations("nav");
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <PageHeader
        eyebrow={`${tNav("shop")} · ${tNav("packs")}`}
        title={t("packsTitle")}
        description={t("packsDesc")}
        className="mb-12"
      />
      <ProductGrid products={items} />
    </div>
  );
}
