import type { Product } from "@/types/product";
import { siteConfig } from "@/lib/site-config";
import { EUR_TO_RSD_RATE } from "@/lib/currency";

export function ProductJsonLd({
  product,
  locale,
}: {
  product: Product;
  locale: string;
}) {
  const url = `${siteConfig.url}/${locale}/products/${product.slug}`;
  const offers = product.variants.map((v) => ({
    "@type": "Offer",
    sku: v.id,
    name: v.label,
    price: (v.priceRSD / EUR_TO_RSD_RATE).toFixed(2),
    priceCurrency: "EUR",
    availability: v.inStock
      ? "https://schema.org/InStock"
      : "https://schema.org/OutOfStock",
    url,
  }));

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.shortDescription || product.description,
    image: product.images.map((i) => i.src),
    sku: product.id,
    brand: { "@type": "Brand", name: siteConfig.name },
    offers: offers.length > 1 ? offers : offers[0],
    ...(product.rating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating.average,
        reviewCount: product.rating.count,
      },
    }),
    ...(product.artist && {
      author: { "@type": "Person", name: product.artist },
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
