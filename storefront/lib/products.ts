import type { Collection, Product } from "@/types/product";

/**
 * SAMPLE / DUMMY DATA — REMOVE BEFORE LAUNCH
 *
 * Used as fallback when Medusa is not configured.
 * Same content (images, descriptions) is mirrored in Medusa via the admin API.
 * Cleanup: delete all products with metadata.is_dummy=true (see scripts/cleanup-dummy.ts).
 */

const IMG = {
  serpent: "https://images.unsplash.com/photo-1576904394143-8cfeacabde55?w=900&auto=format&fit=crop&q=80",
  serpentAlt: "https://images.unsplash.com/photo-1611763123076-b4277e3d8e24?w=900&auto=format&fit=crop&q=80",
  serpentBlackwork: "https://images.unsplash.com/photo-1610942933193-8fafd0973f6d?w=900&auto=format&fit=crop&q=80",
  thornWrap: "https://images.unsplash.com/photo-1543244128-30d70d41e2a9?w=900&auto=format&fit=crop&q=80",
  thornWrapAlt: "https://images.unsplash.com/photo-1759247943688-5d47a84dd615?w=900&auto=format&fit=crop&q=80",
  starterPack: "https://images.unsplash.com/photo-1542727365-19732a80dcfd?w=900&auto=format&fit=crop&q=80",
  lunarMoth: "https://images.unsplash.com/photo-1610942933193-8fafd0973f6d?w=900&auto=format&fit=crop&q=80",
  lunarMothAlt: "https://images.unsplash.com/photo-1686216464646-0aff8f6aa7af?w=900&auto=format&fit=crop&q=80",
  mountainRange: "https://images.unsplash.com/photo-1576904394143-8cfeacabde55?w=900&auto=format&fit=crop&q=80",
  mysteryBox: "https://images.unsplash.com/photo-1759247943688-5d47a84dd615?w=900&auto=format&fit=crop&q=80",
  tenPack: "https://images.unsplash.com/photo-1611008219010-e182a01e1f8f?w=900&auto=format&fit=crop&q=80",
} as const;

export const products: Product[] = [
  {
    id: "p_serpent",
    slug: "serpent",
    title: "Serpent",
    shortDescription: "Hand-drawn snake. Fine-line jagua, blue-black.",
    description:
      "Spiralna zmija nacrtana fine-line tehnikom. Razvija se 24–48 sati u duboku plavo-crnu boju i traje 1–2 nedelje. Inspirisana balkanskim folklorom — zmija kao simbol obnove i tihe pretnje. Štampano u malim serijama u Beogradu.",
    category: "single",
    collection: "balkan-folk",
    artist: "M. Petrović",
    tags: ["fine-line", "animal", "occult", "dummy"],
    images: [
      { src: IMG.serpent, alt: "Serpent transfer" },
      { src: IMG.serpentAlt, alt: "Serpent on hand" },
      { src: IMG.serpentBlackwork, alt: "Serpent blackwork" },
    ],
    badges: ["new", "bestseller"],
    rating: { average: 4.8, count: 42 },
    variants: [
      { id: "v_serpent_mini", size: "mini", label: "Mini · 4 cm", priceRSD: 990, compareAtRSD: 1490, inStock: true },
      { id: "v_serpent_std", size: "standard", label: "Standard · 10 cm", priceRSD: 1490, compareAtRSD: 2290, inStock: true },
      { id: "v_serpent_large", size: "large", label: "Large · 16 cm", priceRSD: 1990, compareAtRSD: 2990, inStock: true },
    ],
  },
  {
    id: "p_thorn-wrap",
    slug: "thorn-wrap",
    title: "Thorn Wrap",
    shortDescription: "Half-sleeve thorny vine, dense black.",
    description:
      "Trnjava loza koja obavija podlakticu. Gust blackwork sa pažljivo postavljenim negative space-om da koža može da diše. Jagua mastilo razvija duboko-plavo-crnu boju nakon 36 sati. Idealno za prvi pokušaj sa sleeve formatom — pre nego što se odlučiš na pravu tetovažu.",
    category: "sleeve",
    collection: "thorn-series",
    artist: "Jana K.",
    tags: ["sleeve", "botanical", "blackwork", "dummy"],
    images: [
      { src: IMG.thornWrap, alt: "Thorn Wrap sleeve" },
      { src: IMG.thornWrapAlt, alt: "Thorn Wrap moody" },
    ],
    badges: ["new"],
    rating: { average: 4.7, count: 18 },
    variants: [
      { id: "v_thorn_half", size: "half-sleeve", label: "Half-sleeve", priceRSD: 2990, compareAtRSD: 4490, inStock: true },
      { id: "v_thorn_full", size: "full-sleeve", label: "Full sleeve", priceRSD: 3490, compareAtRSD: 5490, inStock: true },
    ],
  },
  {
    id: "p_starter-pack",
    slug: "starter-pack",
    title: "Starter Pack · 5",
    shortDescription: "Pet pojedinačnih transfera. Pokušaj liniju.",
    description:
      "Kurirana selekcija od pet small-format transfera iz naše trenutne linije. Mix mini i standard veličina, motivi izabrani iz najprodavanijih dizajna. Lažite vredno pre pravog komada — ili samo nosite pet različitih nedelja.",
    category: "pack",
    tags: ["pack", "gift", "starter", "dummy"],
    images: [{ src: IMG.starterPack, alt: "Starter pack of 5" }],
    badges: ["bestseller"],
    rating: { average: 4.9, count: 91 },
    variants: [
      { id: "v_pack5", size: "standard", label: "Pack of 5", priceRSD: 3990, compareAtRSD: 6490, inStock: true },
    ],
  },
  {
    id: "p_lunar-moth",
    slug: "lunar-moth",
    title: "Lunar Moth",
    shortDescription: "Simetričan moljac, mid-size standard format.",
    description:
      "Simetrična kompozicija u stilu vintage flash sheet-a. Dizajn napravljen da sedi centrirano na grudnoj kosti ili gornjem delu leđa. Krila su nacrtana fine-line tehnikom, telo je popunjeno gustim blackwork-om. Razvoj boje 24–48h, trajanje 7–14 dana.",
    category: "single",
    collection: "celestial",
    artist: "Ana V.",
    tags: ["fine-line", "symmetry", "celestial", "dummy"],
    images: [
      { src: IMG.lunarMoth, alt: "Lunar Moth transfer" },
      { src: IMG.lunarMothAlt, alt: "Lunar Moth on arm" },
    ],
    rating: { average: 4.7, count: 27 },
    variants: [
      { id: "v_moth_std", size: "standard", label: "Standard · 12 cm", priceRSD: 1490, compareAtRSD: 2290, inStock: true },
    ],
  },
  {
    id: "p_mountain-range",
    slug: "mountain-range",
    title: "Mountain Range",
    shortDescription: "Minimalan planinski venac, fine line.",
    description:
      "Čiste linije, geografski apstraktno. Inspirisan Balkanima — Tara, Durmitor, Šara. Najlepši na podlaktici ili rebrima. Tri veličine za biranje — od small wrist piece-a do large statement komada.",
    category: "single",
    artist: "M. Petrović",
    tags: ["fine-line", "minimal", "landscape", "dummy"],
    images: [{ src: IMG.mountainRange, alt: "Mountain range tattoo" }],
    rating: { average: 4.6, count: 33 },
    variants: [
      { id: "v_mountain_mini", size: "mini", label: "Mini · 5 cm", priceRSD: 890, inStock: true },
      { id: "v_mountain_std", size: "standard", label: "Standard · 10 cm", priceRSD: 1390, inStock: true },
      { id: "v_mountain_lg", size: "large", label: "Large · 15 cm", priceRSD: 1890, inStock: true },
    ],
  },
  {
    id: "p_mystery",
    slug: "mystery-box",
    title: "Mystery Box",
    shortDescription: "Iznenađenje. Pretežno mini i standard format.",
    description:
      "Zapečaćen izbor — biramo mi. Tri do pet transfera iz trenutne i unreleased linije. Bez vraćanja. Idealno ako veruješ našem ukusu više nego svom — ili ako tražiš da se iznenađenje radi umesto tebe. Svaka kutija ima drugačiji mix.",
    category: "mystery",
    tags: ["mystery", "limited", "dummy"],
    images: [{ src: IMG.mysteryBox, alt: "Mystery box" }],
    badges: ["limited"],
    rating: { average: 4.6, count: 33 },
    variants: [
      { id: "v_mystery", size: "standard", label: "Mystery Box", priceRSD: 2790, inStock: true },
    ],
  },
  {
    id: "p_ten-pack",
    slug: "ten-pack",
    title: "Ten Pack",
    shortDescription: "Deset pojedinačnih. Pun ukus linije.",
    description:
      "Deset transfera u mixed formatu — od mini do standard veličina, kroz više kolekcija. Idealan poklon, ili tvoj garderober za naredne tri nedelje. Mix se rotira mesečno — svaki pack je različit.",
    category: "pack",
    tags: ["pack", "gift", "dummy"],
    images: [{ src: IMG.tenPack, alt: "Ten pack" }],
    rating: { average: 4.8, count: 56 },
    variants: [
      { id: "v_pack10", size: "standard", label: "Pack of 10", priceRSD: 6490, compareAtRSD: 9990, inStock: true },
    ],
  },
];

export const collections: Collection[] = [
  {
    slug: "balkan-folk",
    title: "Balkan Folk",
    description: "Motifs drawn from Balkan textiles, folk magic and old jewelry.",
    productIds: ["p_serpent"],
  },
  {
    slug: "thorn-series",
    title: "Thorn Series",
    description: "Botanical blackwork. Vines, thorns, dense linework.",
    productIds: ["p_thorn-wrap"],
  },
  {
    slug: "celestial",
    title: "Celestial",
    description: "Moths, moons, symmetry.",
    productIds: ["p_lunar-moth"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((p) => p.category === category);
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.badges?.includes("new"));
}

export function getSaleProducts(): Product[] {
  return products.filter((p) =>
    p.variants.some((v) => v.compareAtRSD && v.compareAtRSD > v.priceRSD),
  );
}

export function getFeaturedProducts(limit = 6): Product[] {
  return products.slice(0, limit);
}
