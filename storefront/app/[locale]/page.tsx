import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/product/product-grid";
import { getFeaturedProducts } from "@/lib/products-server";
import type { Product } from "@/types/product";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const featured = await getFeaturedProducts(8);
  return <Content featured={featured} />;
}

function Content({ featured }: { featured: Product[] }) {
  const t = useTranslations("home");
  const tCommon = useTranslations("common");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto max-w-[1500px] px-6 pb-24 pt-16 md:px-10">
          <div className="mb-6 inline-flex items-center gap-2 border border-primary px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            <span className="inline-block size-2 rounded-full bg-primary" />
            {t("heroEyebrow")}
          </div>
          <h1 className="font-heading text-[clamp(56px,11vw,180px)] uppercase leading-[0.92] tracking-[-0.01em]">
            {t("heroTitle")}
            <br />
            <span className="text-primary">{t("heroTitleAccent")}</span>.
          </h1>
          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12">
            <p className="text-base leading-relaxed text-muted-foreground md:col-span-5">
              {t("heroDescription")}
            </p>
            <div className="flex flex-col items-start gap-3 md:col-span-4 md:col-start-9">
              <Button
                render={<Link href="/shop" />}
                className="w-full rounded-none border-2 border-primary bg-primary px-8 py-4 font-mono text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground"
              >
                {t("ctaShop")} →
              </Button>
              <Button
                render={<Link href="/how-it-works" />}
                variant="outline"
                className="w-full rounded-none border-2 px-8 py-4 font-mono text-sm font-bold uppercase tracking-[0.2em]"
              >
                {t("ctaHowItWorks")}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 md:grid-cols-4">
          <Stat n="218" label="REVIEWS" />
          <Stat n="4.8★" label="AVG RATING" />
          <Stat n="48H" label="DEV TIME" />
          <Stat n="14D" label="WEAR TIME" />
        </div>
      </section>

      {/* Featured products */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:px-10">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                /catalogue-04
              </p>
              <h2 className="mt-3 font-heading text-5xl uppercase leading-none tracking-[0.02em] md:text-7xl">
                {t("featuredTitle")}
              </h2>
            </div>
            <Link
              href="/shop"
              className="hidden font-mono text-xs uppercase tracking-[0.2em] underline underline-offset-8 md:block"
            >
              {tCommon("viewAll")} →
            </Link>
          </div>
          <ProductGrid products={featured} />
        </div>
      </section>

      {/* Manifesto */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 md:grid-cols-12">
          <div className="col-span-12 border-r border-border bg-primary p-10 text-primary-foreground md:col-span-5 md:p-14">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em]">
              /manifesto
            </p>
            <h2 className="mt-4 font-heading text-5xl uppercase leading-[0.95] tracking-[0.02em] md:text-6xl">
              Skin-deep,
              <br />
              on purpose.
            </h2>
          </div>
          <div className="col-span-12 p-10 md:col-span-7 md:p-14">
            <p className="max-w-2xl text-base leading-relaxed">
              {t("trustEuDesc")} {t("trustPlantDesc")}
            </p>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {t("trustShipDesc")}
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 md:grid-cols-3">
          <Ritual n="01." title={t("step1Title").toUpperCase()} desc={t("step1Desc")} />
          <Ritual n="02." title={t("step2Title").toUpperCase()} desc={t("step2Desc")} />
          <Ritual n="03." title={t("step3Title").toUpperCase()} desc={t("step3Desc")} />
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 md:grid-cols-3">
          <CategoryCard
            n="A"
            title={t("categorySingles")}
            href="/shop/singles"
            description={t("categorySinglesDesc")}
          />
          <CategoryCard
            n="B"
            title={t("categorySleeves")}
            href="/shop/sleeves"
            description={t("categorySleevesDesc")}
          />
          <CategoryCard
            n="C"
            title={t("categoryPacks")}
            href="/shop/packs"
            description={t("categoryPacksDesc")}
          />
        </div>
      </section>

      {/* UGC */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:px-10">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                /tagged
              </p>
              <h2 className="mt-3 font-heading text-4xl uppercase leading-none tracking-[0.02em] md:text-6xl">
                {t("ugcTitle")}
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-card"
                aria-hidden
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="border-r border-border p-8 last:border-r-0">
      <p className="font-heading text-5xl uppercase tracking-[0.02em]">{n}</p>
      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

function Ritual({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <div className="border-r border-border p-10 last:border-r-0 md:p-14">
      <p className="font-mono text-sm text-primary">{n}</p>
      <h3 className="mt-4 font-heading text-5xl uppercase tracking-[0.02em]">
        {title}
      </h3>
      <p className="mt-4 font-mono text-xs uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
        {desc}
      </p>
    </div>
  );
}

function CategoryCard({
  n,
  title,
  href,
  description,
}: {
  n: string;
  title: string;
  href: "/shop/singles" | "/shop/sleeves" | "/shop/packs";
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group relative flex aspect-[4/3] flex-col justify-end border-r border-border bg-card p-10 transition-colors last:border-r-0 hover:bg-primary hover:text-primary-foreground"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary group-hover:text-primary-foreground">
        / {n}
      </p>
      <h3 className="mt-4 font-heading text-4xl uppercase tracking-[0.02em] md:text-5xl">
        {title}
      </h3>
      <p className="mt-3 max-w-xs font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary-foreground/80">
        {description}
      </p>
      <span className="mt-6 inline-block font-mono text-xs uppercase tracking-[0.2em]">
        SHOP →
      </span>
    </Link>
  );
}
