import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { ProductGrid } from "@/components/product/product-grid";
import { SortDropdown } from "@/components/product/sort-dropdown";
import { sortProducts } from "@/lib/sort-products";
import { getProducts } from "@/lib/products-server";
import type { Product } from "@/types/product";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ sort?: string }>;
};

export default async function ShopPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { sort } = await searchParams;
  setRequestLocale(locale);
  const items = sortProducts(await getProducts(), sort ?? null);
  return <Content items={items} />;
}

function Content({ items }: { items: Product[] }) {
  const t = useTranslations("shop");
  const tNav = useTranslations("nav");
  return (
    <div className="mx-auto max-w-[1500px] px-6 py-12 md:px-10">
      <PageHeader
        eyebrow={tNav("shop")}
        title={t("allTitle")}
        description={t("allDesc")}
        className="mb-8"
      />
      <div className="mb-8 flex items-center justify-between">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          {items.length} {items.length === 1 ? "product" : "products"}
        </p>
        <SortDropdown />
      </div>
      <ProductGrid products={items} />
    </div>
  );
}
