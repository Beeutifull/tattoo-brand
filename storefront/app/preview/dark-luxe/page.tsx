import Link from "next/link";

const palette = {
  bg: "#0A0A0A",
  fg: "#F5F2EE",
  accent: "#C9A961",
  card: "#161513",
  border: "#262422",
  muted: "#8A847B",
};

const products = [
  { title: "Serpent", price: "1.490", artist: "M. Petrović", category: "Single · 4–16 cm" },
  { title: "Thorn Wrap", price: "2.990", artist: "Jana K.", category: "Sleeve · half / full" },
  { title: "Starter Pack · 5", price: "3.990", artist: "Curated", category: "Pack · five mixed singles" },
];

export default function DarkLuxePreview() {
  return (
    <div
      style={{
        background: palette.bg,
        color: palette.fg,
        fontFamily: "var(--font-inter)",
      }}
      className="min-h-screen"
    >
      {/* Top bar */}
      <div
        className="border-b text-center"
        style={{
          borderColor: palette.border,
          color: palette.muted,
        }}
      >
        <div className="mx-auto px-6 py-2.5 text-[11px] uppercase tracking-[0.3em]">
          besplatna dostava preko 5.000 rsd · 1–2 dana po srbiji · pouzeće
        </div>
      </div>

      {/* Header */}
      <header
        className="border-b"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
          <Link
            href="/preview"
            className="text-[11px] uppercase tracking-[0.25em]"
            style={{ color: palette.muted }}
          >
            ← back
          </Link>
          <span
            className="text-2xl"
            style={{
              fontFamily: "var(--font-playfair)",
              letterSpacing: "0.02em",
            }}
          >
            INKLINE
          </span>
          <nav
            className="hidden gap-7 text-[11px] uppercase tracking-[0.25em] md:flex"
            style={{ color: palette.fg }}
          >
            <a href="#" className="hover:opacity-60">Atelier</a>
            <a href="#" className="hover:opacity-60">Account</a>
            <a href="#" className="hover:opacity-60">Bag (0)</a>
          </nav>
        </div>
        <div className="border-t" style={{ borderColor: palette.border }}>
          <div
            className="mx-auto flex max-w-7xl items-center justify-center gap-9 px-8 py-3 text-[11px] uppercase tracking-[0.25em]"
            style={{ color: palette.muted }}
          >
            <a href="#" className="hover:text-[var(--fg)]">Tetovaže</a>
            <a href="#">Rukavi</a>
            <a href="#">Paketi</a>
            <a href="#">Mystery</a>
            <a href="#">Umetnici</a>
            <a href="#">Ritual</a>
          </div>
        </div>
      </header>

      {/* Hero — full bleed dark with gold accent */}
      <section
        className="relative overflow-hidden border-b"
        style={{ borderColor: palette.border }}
      >
        <div
          className="relative aspect-[16/9] w-full md:aspect-[21/9]"
          style={{
            background: `radial-gradient(circle at 30% 50%, #1c1814 0%, ${palette.bg} 60%)`,
          }}
        >
          <div
            className="absolute inset-0 flex items-center justify-center text-xs italic"
            style={{ color: palette.muted }}
          >
            [ moody photo · ruka, zlatna svetlost ]
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-8 py-24 text-center">
          <p
            className="text-[10px] uppercase tracking-[0.4em]"
            style={{ color: palette.accent }}
          >
            collection 04 — proleće
          </p>
          <h1
            className="mt-8 text-5xl leading-[1.05] md:text-7xl"
            style={{
              fontFamily: "var(--font-playfair)",
              fontWeight: 400,
            }}
          >
            Tetovaže
            <br />
            <em
              style={{ color: palette.accent, fontWeight: 400 }}
            >
              što traju
            </em>
            <br />
            tačno koliko treba.
          </h1>
          <p
            className="mx-auto mt-8 max-w-xl text-base leading-relaxed"
            style={{ color: palette.muted }}
          >
            Biljni jagua transferi, sertifikovani po EU kozmetičkom standardu.
            Razvijaju se 24 sata, traju dve nedelje, nestaju bez traga.
            Kreirano u Beogradu, štampano u malim serijama.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <button
              className="px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] transition hover:opacity-90"
              style={{
                background: palette.accent,
                color: palette.bg,
              }}
            >
              pogledaj kolekciju
            </button>
            <button
              className="border px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] transition hover:bg-white/5"
              style={{
                borderColor: palette.fg + "44",
                color: palette.fg,
              }}
            >
              kako se nanosi
            </button>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section
        className="border-b"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px md:grid-cols-3" style={{ background: palette.border }}>
          {[
            ["Biljno", "Jagua + genipin reaktivno"],
            ["Sertifikovano", "Notifikovano kod ALIMS-a"],
            ["Ručno", "Štampano u malim serijama"],
          ].map(([t, d]) => (
            <div
              key={t}
              className="px-8 py-10 text-center"
              style={{ background: palette.bg }}
            >
              <p
                className="text-2xl italic"
                style={{
                  color: palette.accent,
                  fontFamily: "var(--font-playfair)",
                }}
              >
                ✦
              </p>
              <p
                className="mt-3 text-base"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {t}
              </p>
              <p
                className="mt-1 text-xs uppercase tracking-[0.2em]"
                style={{ color: palette.muted }}
              >
                {d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="border-b" style={{ borderColor: palette.border }}>
        <div className="mx-auto max-w-7xl px-8 py-20">
          <div className="mb-14 flex items-end justify-between border-b pb-6" style={{ borderColor: palette.border }}>
            <div>
              <p
                className="text-[10px] uppercase tracking-[0.4em]"
                style={{ color: palette.accent }}
              >
                this season
              </p>
              <h2
                className="mt-3 text-4xl italic md:text-6xl"
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontWeight: 400,
                }}
              >
                The atelier line.
              </h2>
            </div>
            <a
              href="#"
              className="text-[11px] uppercase tracking-[0.25em] underline underline-offset-8"
              style={{ color: palette.accent }}
            >
              view all →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {products.map((p) => (
              <article key={p.title}>
                <div
                  className="relative aspect-[3/4] overflow-hidden"
                  style={{ background: palette.card }}
                >
                  <div
                    className="absolute inset-0 flex items-center justify-center text-xs italic"
                    style={{ color: palette.muted }}
                  >
                    [ {p.title} ]
                  </div>
                  <div
                    className="absolute bottom-4 left-4 right-4 flex items-end justify-between border-t pt-3"
                    style={{ borderColor: palette.muted + "55" }}
                  >
                    <p
                      className="text-[10px] uppercase tracking-[0.3em]"
                      style={{ color: palette.muted }}
                    >
                      {p.category}
                    </p>
                    <p
                      className="text-[10px] uppercase tracking-[0.3em]"
                      style={{ color: palette.accent }}
                    >
                      ✦
                    </p>
                  </div>
                </div>
                <div className="mt-5">
                  <div className="flex items-baseline justify-between">
                    <h3
                      className="text-2xl italic"
                      style={{
                        fontFamily: "var(--font-playfair)",
                        fontWeight: 400,
                      }}
                    >
                      {p.title}
                    </h3>
                    <p className="text-sm" style={{ color: palette.accent }}>
                      {p.price} RSD
                    </p>
                  </div>
                  <p
                    className="mt-1 text-[11px] uppercase tracking-[0.25em]"
                    style={{ color: palette.muted }}
                  >
                    by {p.artist}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="border-b" style={{ borderColor: palette.border, background: palette.card }}>
        <div className="mx-auto max-w-3xl px-8 py-28 text-center">
          <p
            className="text-2xl"
            style={{ color: palette.accent, fontFamily: "var(--font-playfair)" }}
          >
            ❝
          </p>
          <p
            className="mt-4 text-3xl italic leading-[1.3] md:text-5xl"
            style={{
              fontFamily: "var(--font-playfair)",
              fontWeight: 400,
            }}
          >
            Looks like the real thing — until,
            <br />
            <em>quietly</em>, it isn&apos;t.
          </p>
          <p
            className="mt-8 text-[11px] uppercase tracking-[0.3em]"
            style={{ color: palette.muted }}
          >
            — Vogue Adria, in conversation, 2026
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div
          className="mx-auto flex max-w-7xl flex-col gap-2 px-8 py-10 text-[11px] uppercase tracking-[0.3em] md:flex-row md:items-center md:justify-between"
          style={{ color: palette.muted }}
        >
          <p>© 2026 INKLINE — Atelier preview</p>
          <p>Notifikovano kod ALIMS-a · Made in Belgrade</p>
        </div>
      </footer>
    </div>
  );
}
