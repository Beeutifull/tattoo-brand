import type { Product } from "@/types/product";
import { ProductCard } from "@/components/product/product-card";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {"// No products in this drop yet."}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3 lg:grid-cols-4">
      {products.map((product, i) => (
        <div key={product.id} className="bg-background">
          <ProductCard product={product} index={i} />
        </div>
      ))}
    </div>
  );
}
