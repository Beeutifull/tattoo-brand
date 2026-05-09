import Link from "next/link";

const previews = [
  {
    href: "/preview/brutalist",
    title: "Brutalist",
    inspiration: "Acne · Off-White",
    palette: ["#0E0E0C", "#DAFF00", "#F5F0E1"],
    font: "Anton + JetBrains Mono",
    blurb:
      "Crna BG, acid yellow akcent, asymmetric grid, gigantic Anton heading.",
    isNew: true,
  },
  {
    href: "/preview/underground",
    title: "Underground Tattoo",
    inspiration: "Tattoo flash · Aesop dark",
    palette: ["#0F0E0C", "#EAE2D3", "#8B2E1A"],
    font: "Cormorant Italic + Space Mono",
    blurb:
      "Deep black + parchment + ink red. Vintage flash sheet feel sa MMXXVI rimskim brojevima.",
    isNew: true,
  },
  {
    href: "/preview/dark-luxe",
    title: "Dark Luxe",
    inspiration: "Brief default · Vogue Adria",
    palette: ["#0A0A0A", "#F5F2EE", "#C9A961"],
    font: "Playfair + Inter",
    blurb:
      "True black + warm cream + gold accent. Atelier vibe, fashion luxury.",
    isNew: true,
  },
  {
    href: "/preview/editorial",
    title: "Editorial",
    inspiration: "Glossier",
    palette: ["#FFFFFF", "#0A0A0A", "#C9462E"],
    font: "DM Serif Display + Inter",
    blurb:
      "Pure white + crna + rust akcent. Massive serif heading preko fotografije.",
  },
  {
    href: "/preview/soft-modern",
    title: "Soft Modern",
    inspiration: "Temporalis · Kosas",
    palette: ["#F8EDEB", "#1A2D45", "#E8967A"],
    font: "Albert Sans",
    blurb:
      "Topla bež-roze pozadina, navy text, terracotta akcent. Friendly beauty D2C.",
  },
  {
    href: "/preview/apothecary",
    title: "Apothecary Luxe",
    inspiration: "Aesop",
    palette: ["#FFFEF2", "#333333", "#1F2D14"],
    font: "EB Garamond + Inter",
    blurb:
      "Cream BG, humanist serif italic, library/apothecary feel.",
  },
];

export default function PreviewIndex() {
  return (
    <div
      style={{ fontFamily: "var(--font-inter)" }}
      className="min-h-screen bg-zinc-50 px-6 py-16 text-zinc-900"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Design Previews · v2
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Šest pravaca za INKLINE
          </h1>
          <p className="mt-3 max-w-xl text-zinc-600">
            Tri nova edgy/luxury pravca + tri originalna. Klikni na svaki da
            vidiš kako izgleda kao kompletna početna stranica.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {previews.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group relative block overflow-hidden rounded-lg border border-zinc-200 bg-white transition hover:border-zinc-400"
            >
              {p.isNew && (
                <span className="absolute right-3 top-3 z-10 rounded-full bg-zinc-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
                  New
                </span>
              )}
              <div
                className="flex h-32 flex-col justify-end p-4"
                style={{ background: p.palette[0] }}
              >
                <div className="flex gap-1">
                  {p.palette.map((c) => (
                    <span
                      key={c}
                      className="size-6 rounded-full ring-1 ring-black/10"
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                  {p.inspiration}
                </p>
                <h2 className="mt-1 text-lg font-semibold">{p.title}</h2>
                <p className="mt-2 text-xs text-zinc-500">{p.font}</p>
                <p className="mt-3 text-sm text-zinc-600">{p.blurb}</p>
                <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-widest underline underline-offset-4 group-hover:no-underline">
                  Otvori →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-10 text-xs text-zinc-500">
          Svi koriste iste demo proizvode i istu strukturu — samo paleta,
          tipografija i layout se menjaju.
        </p>
      </div>
    </div>
  );
}
