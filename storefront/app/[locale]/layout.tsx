import type { Metadata } from "next";
import { Inter, Anton, JetBrains_Mono } from "next/font/google";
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
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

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
    <html
      lang={locale}
      className={`${inter.variable} ${anton.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <NextIntlClientProvider>
          <CurrencyProvider>
            <Header searchProducts={searchProducts} />
            <main className="flex-1">{children}</main>
            <Footer />
            <CookieBanner />
            <ConsentScripts />
            <Toaster richColors closeButton position="bottom-right" />
          </CurrencyProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
