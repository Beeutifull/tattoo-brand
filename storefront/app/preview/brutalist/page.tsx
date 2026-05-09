import Link from "next/link";

const palette = {
  bg: "#0E0E0C",
  fg: "#F5F0E1",
  accent: "#DAFF00",
  accent2: "#FF4500",
  border: "#2A2A28",
  muted: "#7A7A75",
};

const products = [
  { id: "01", title: "Serpent", price: "1490", artist: "M. Petrović", cat: "single" },
  { id: "02", title: "Thorn Wrap", price: "2990", artist: "Jana K.", cat: "sleeve" },
  { id: "03", title: "Starter Pack 5", price: "3990", artist: "—", cat: "pack" },
];

export default function BrutalistPreview() {
  return (
    <div
      style={{
        background: palette.bg,
        color: palette.fg,
        fontFamily: "var(--font-inter)",
      }}
      className="min-h-screen"
    >
      {/* Top scrolling bar */}
      <div
        className="overflow-hidden border-b"
        style={{
          background: palette.accent,
          color: palette.bg,
          borderColor: palette.bg,
          fontFamily: "var(--font-jetbrains)",
        }}
      >
        <div className="flex animate-pulse whitespace-nowrap py-1.5 text-[10px] font-bold uppercase tracking-[0.3em]">
          <span className="px-6">{"// FREE SHIPPING / ORDERS 5K+ RSD"}</span>
          <span className="px-6">{"// 1—2 DAY SRB DELIVERY"}</span>
          <span className="px-6">{"// CASH ON DELIVERY ONLY"}</span>
          <span className="px-6">{"// ALIMS NOTIFIED"}</span>
          <span className="px-6">{"// FREE SHIPPING / ORDERS 5K+ RSD"}</span>
          <span className="px-6">{"// 1—2 DAY SRB DELIVERY"}</span>
        </div>
      </div>

      {/* Header */}
      <header
        className="border-b"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto grid max-w-[1500px] grid-cols-3 items-center px-6 py-4">
          <Link
            href="/preview"
            style={{ fontFamily: "var(--font-jetbrains)" }}
            className="text-xs uppercase tracking-widest"
          >
            ← /preview
          </Link>
          <div className="flex justify-center">
            <span
              style={{
                fontFamily: "var(--font-anton)",
                letterSpacing: "0.08em",
              }}
              className="text-3xl"
            >
              INKLINE™
            </span>
          </div>
          <nav
            className="flex justify-end gap-5 text-xs uppercase tracking-widest"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            <a href="#">SHOP</a>
            <a href="#">SEARCH</a>
            <a href="#">BAG/0</a>
          </nav>
        </div>
        <div
          className="border-t"
          style={{ borderColor: palette.border }}
        >
          <div
            className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-2 text-[11px] uppercase tracking-widest"
            style={{ fontFamily: "var(--font-jetbrains)", color: palette.muted }}
          >
            <span>TATTOOS / SLEEVES / PACKS / NEW / SALE</span>
            <span>SR · EN · RSD · EUR</span>
          </div>
        </div>
      </header>

      {/* Hero — massive Anton title */}
      <section className="relative overflow-hidden border-b" style={{ borderColor: palette.border }}>
        <div className="mx-auto max-w-[1500px] px-6 pb-24 pt-16">
          <div
            className="mb-6 inline-flex items-center gap-2 border px-3 py-1 text-[10px] uppercase tracking-[0.3em]"
            style={{
              borderColor: palette.accent,
              color: palette.accent,
              fontFamily: "var(--font-jetbrains)",
            }}
          >
            <span className="inline-block size-2 rounded-full" style={{ background: palette.accent }} />
            DROP /04 — LIVE NOW
          </div>
          <h1
            style={{
              fontFamily: "var(--font-anton)",
              lineHeight: 0.85,
              letterSpacing: "-0.02em",
            }}
            className="text-[18vw] uppercase md:text-[14vw]"
          >
            INK LIKE
            <br />
            <span style={{ color: palette.accent }}>YOU</span> MEAN IT.
          </h1>
          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12">
            <p className="md:col-span-5 text-base leading-relaxed" style={{ color: palette.muted }}>
              Jagua + genipin reaktivno mastilo, sertifikovano kod ALIMS-a.
              Razvija se 24h, traje 2 nedelje, nestaje bez traga. Kreirano u
              Beogradu, štampano u malim serijama, testirano na koži pre
              slanja.
            </p>
            <div className="md:col-span-4 md:col-start-9 flex flex-col items-start gap-4">
              <button
                className="w-full border-2 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] transition hover:opacity-80"
                style={{
                  borderColor: palette.accent,
                  background: palette.accent,
                  color: palette.bg,
                  fontFamily: "var(--font-inter)",
                }}
              >
                SHOP THE DROP →
              </button>
              <button
                className="w-full border-2 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] transition hover:opacity-80"
                style={{
                  borderColor: palette.fg,
                  background: "transparent",
                  color: palette.fg,
                  fontFamily: "var(--font-inter)",
                }}
              >
                HOW IT WORKS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section
        className="border-b"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 md:grid-cols-4">
          {[
            ["218", "REVIEWS"],
            ["4.8★", "AVG RATING"],
            ["48H", "DEV TIME"],
            ["14D", "WEAR TIME"],
          ].map(([n, label]) => (
            <div
              key={label}
              className="border-r p-8 last:border-r-0"
              style={{ borderColor: palette.border }}
            >
              <p
                style={{
                  fontFamily: "var(--font-anton)",
                  letterSpacing: "0.02em",
                }}
                className="text-5xl"
              >
                {n}
              </p>
              <p
                className="mt-2 text-[11px] uppercase tracking-[0.3em]"
                style={{
                  color: palette.muted,
                  fontFamily: "var(--font-jetbrains)",
                }}
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section
        className="border-b"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto max-w-[1500px] px-6 py-16">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p
                className="text-[10px] uppercase tracking-[0.3em]"
                style={{
                  color: palette.accent,
                  fontFamily: "var(--font-jetbrains)",
                }}
              >
                /CATALOGUE-04
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-anton)",
                  letterSpacing: "0.02em",
                }}
                className="mt-3 text-6xl uppercase md:text-7xl"
              >
                THE LINE-UP
              </h2>
            </div>
            <a
              href="#"
              className="text-xs uppercase tracking-[0.2em] underline underline-offset-8"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              VIEW ALL [12] →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {products.map((p) => (
              <article
                key={p.id}
                className="group border"
                style={{ borderColor: palette.border }}
              >
                <div
                  className="relative aspect-[4/5] overflow-hidden"
                  style={{ background: "#1a1a18" }}
                >
                  <div
                    className="absolute left-3 top-3 border px-2 py-0.5 text-[10px] uppercase tracking-widest"
                    style={{
                      borderColor: palette.accent,
                      color: palette.accent,
                      fontFamily: "var(--font-jetbrains)",
                    }}
                  >
                    /{p.id}
                  </div>
                  <div
                    className="absolute inset-0 flex items-center justify-center text-xs"
                    style={{
                      color: palette.muted,
                      fontFamily: "var(--font-jetbrains)",
                    }}
                  >
                    [ {p.title.toUpperCase()} ]
                  </div>
                </div>
                <div
                  className="border-t p-4"
                  style={{ borderColor: palette.border }}
                >
                  <div className="flex items-baseline justify-between">
                    <h3
                      className="text-2xl uppercase"
                      style={{
                        fontFamily: "var(--font-anton)",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {p.title}
                    </h3>
                    <p
                      className="text-sm font-bold"
                      style={{ fontFamily: "var(--font-jetbrains)" }}
                    >
                      {p.price} RSD
                    </p>
                  </div>
                  <p
                    className="mt-1 text-[10px] uppercase tracking-[0.25em]"
                    style={{
                      color: palette.muted,
                      fontFamily: "var(--font-jetbrains)",
                    }}
                  >
                    /{p.cat} · BY {p.artist}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto block */}
      <section className="border-b" style={{ borderColor: palette.border }}>
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 md:grid-cols-12">
          <div
            className="col-span-12 border-r p-8 md:col-span-4 md:p-12"
            style={{
              borderColor: palette.border,
              background: palette.accent,
              color: palette.bg,
            }}
          >
            <p
              className="text-[10px] uppercase tracking-[0.3em]"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              /MANIFESTO
            </p>
            <h2
              style={{
                fontFamily: "var(--font-anton)",
                letterSpacing: "0.02em",
              }}
              className="mt-4 text-5xl uppercase leading-[0.95]"
            >
              SKIN-DEEP,
              <br />
              ON PURPOSE.
            </h2>
          </div>
          <div className="col-span-12 p-8 md:col-span-8 md:p-12">
            <p className="max-w-2xl text-base leading-relaxed">
              Tetovaža je obaveza. Forever. Mi pravimo nešto između — biljni
              transferi koji izgledaju kao prava tetovaža, ali nestanu kad ti
              dosadi. Bez igala, bez ožiljaka, bez ugovora.
            </p>
            <p
              className="mt-8 max-w-2xl text-base leading-relaxed"
              style={{ color: palette.muted }}
            >
              Kreirano sa balkanskim umetnicima, štampano u malim serijama u
              Beogradu, testirano na koži pre slanja. EU kozmetički standard,
              notifikovano kod ALIMS-a.
            </p>
          </div>
        </div>
      </section>

      {/* How it works grid */}
      <section className="border-b" style={{ borderColor: palette.border }}>
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 md:grid-cols-3">
          {[
            ["01.", "APPLY", "60 SECONDS PRESS / CLEAN DRY SKIN"],
            ["02.", "DEVELOP", "24-48H / JAGUA OXIDATION / DEEP BLUE-BLACK"],
            ["03.", "WEAR", "1-2 WEEKS / FADES NATURALLY / NO RESIDUE"],
          ].map(([n, title, desc]) => (
            <div
              key={n}
              className="border-r p-10 last:border-r-0 md:p-12"
              style={{ borderColor: palette.border }}
            >
              <p
                className="text-sm"
                style={{
                  color: palette.accent,
                  fontFamily: "var(--font-jetbrains)",
                }}
              >
                {n}
              </p>
              <h3
                className="mt-4 text-5xl uppercase"
                style={{
                  fontFamily: "var(--font-anton)",
                  letterSpacing: "0.02em",
                }}
              >
                {title}
              </h3>
              <p
                className="mt-4 text-xs uppercase tracking-[0.2em]"
                style={{
                  color: palette.muted,
                  fontFamily: "var(--font-jetbrains)",
                  lineHeight: 1.7,
                }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div
          className="mx-auto flex max-w-[1500px] flex-col gap-2 px-6 py-8 text-[11px] uppercase tracking-widest md:flex-row md:items-center md:justify-between"
          style={{
            color: palette.muted,
            fontFamily: "var(--font-jetbrains)",
          }}
        >
          <p>© 2026 INKLINE™ — BRUTALIST PREVIEW</p>
          <p>ALIMS-NOTIFIED · MADE IN BELGRADE · v0.4</p>
        </div>
      </footer>
    </div>
  );
}
