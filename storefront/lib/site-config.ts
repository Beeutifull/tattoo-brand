export const siteConfig = {
  name: "INKLINE",
  url: "https://inkline.example",
  ogImage: "/og.png",
  contact: {
    email: "hello@inkline.example",
    instagram: "https://instagram.com/inkline",
    tiktok: "https://tiktok.com/@inkline",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export const mainNav = [
  { key: "shop", href: "/shop" },
  { key: "singles", href: "/shop/singles" },
  { key: "sleeves", href: "/shop/sleeves" },
  { key: "packs", href: "/shop/packs" },
  { key: "new", href: "/shop/new" },
  { key: "sale", href: "/shop/sale" },
  { key: "howItWorks", href: "/how-it-works" },
  { key: "artists", href: "/artists" },
] as const;

export const footerNav = {
  shop: [
    { key: "all", href: "/shop" },
    { key: "singles", href: "/shop/singles" },
    { key: "sleeves", href: "/shop/sleeves" },
    { key: "packs", href: "/shop/packs" },
    { key: "new", href: "/shop/new" },
    { key: "sale", href: "/shop/sale" },
  ],
  help: [
    { key: "how", href: "/how-it-works" },
    { key: "care", href: "/care-instructions" },
    { key: "shipping", href: "/shipping" },
    { key: "returns", href: "/returns" },
    { key: "faq", href: "/faq" },
    { key: "contact", href: "/contact" },
  ],
  brand: [
    { key: "about", href: "/about" },
    { key: "artists", href: "/artists" },
    { key: "custom", href: "/custom" },
    { key: "reviews", href: "/reviews" },
  ],
  legal: [
    { key: "privacy", href: "/privacy" },
    { key: "terms", href: "/terms" },
    { key: "cookies", href: "/cookies" },
    { key: "cosmetics", href: "/legal/responsible-person" },
  ],
} as const;

export const accountNav = [
  { key: "navOverview", href: "/account" },
  { key: "navOrders", href: "/account/orders" },
  { key: "navAddresses", href: "/account/addresses" },
  { key: "navWishlist", href: "/account/wishlist" },
  { key: "navSettings", href: "/account/settings" },
] as const;
