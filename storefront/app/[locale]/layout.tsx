import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/layout/header";
import { getProducts } from "@/lib/products-server";
import { Footer } from "@/components/layout/footer";
import { CookieBanner } from "@/components/cookie-banner";
import { ConsentScripts } from "@/components/consent-scripts";
import { CurrencyProvider } from "@/lib/currency";
import { siteConfig } from "@/lib/site-config";
import { routing } from "@/i18n/routing";
import { LocaleLangSetter } from "./locale-lang-setter";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return {
    title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
    description: t("heroDescription"),
    metadataBase: new URL(siteConfig.url),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const searchProducts = await getProducts();

  return (
    <NextIntlClientProvider>
      <CurrencyProvider>
        <LocaleLangSetter locale={locale} />
        <Header searchProducts={searchProducts} />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />
        <ConsentScripts />
        <Toaster richColors closeButton position="bottom-right" />
      </CurrencyProvider>
    </NextIntlClientProvider>
  );
}
