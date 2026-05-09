import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { ProductGrid } from "@/components/product/product-grid";
import {
  getCollectionBySlug,
  getProducts,
} from "@/lib/products-server";
import type { Product } from "@/types/product";

type Props = { params: Promise<{ slug: string; locale: string }> };

export default async function CollectionPage({ params }: Props) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const [collection, allProducts] = await Promise.all([
    getCollectionBySlug(slug),
    getProducts(),
  ]);
  if (!collection) notFound();

  const items = allProducts.filter((p) => collection.productIds.includes(p.id));
  return (
    <Content
      title={collection.title}
      description={collection.description}
      items={items}
    />
  );
}

function Content({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: Product[];
}) {
  const t = useTranslations("nav");
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <PageHeader
        eyebrow={t("shop")}
        title={title}
        description={description}
        className="mb-12"
      />
      <ProductGrid products={items} />
    </div>
  );
}
