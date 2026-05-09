import Link from "next/link";

const palette = {
  bg: "#0F0E0C",
  fg: "#EAE2D3",
  accent: "#8B2E1A",
  parchment: "#1A1815",
  border: "#2C2A26",
  muted: "#9A8F7A",
};

const products = [
  { title: "Serpent", price: "1.490", artist: "M. Petrović", note: "fine line · jagua", year: "MMXXVI" },
  { title: "Thorn Wrap", price: "2.990", artist: "Jana K.", note: "half-sleeve · blackwork", year: "MMXXVI" },
  { title: "Starter Pack · V", price: "3.990", artist: "the house", note: "five mixed singles", year: "MMXXVI" },
];

export default function UndergroundPreview() {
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
          fontFamily: "var(--font-space-mono)",
          color: palette.muted,
        }}
      >
        <div className="mx-auto px-6 py-2 text-[10px] uppercase tracking-[0.3em]">
          notifikovano kod ALIMS-a · made in Belgrade · est. MMXXVI
        </div>
      </div>

      {/* Header — emblem style */}
      <header
        className="border-b"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto max-w-7xl px-8 py-10 text-center">
          <Link
            href="/preview"
            className="absolute left-8 mt-1 text-[10px] uppercase tracking-[0.3em]"
            style={{ fontFamily: "var(--font-space-mono)", color: palette.muted }}
          >
            ← back
          </Link>
          <div
            className="mx-auto flex w-fit items-center gap-3 text-[10px] uppercase tracking-[0.4em]"
            style={{ fontFamily: "var(--font-space-mono)", color: palette.muted }}
          >
            <span style={{ color: palette.accent }}>✦</span>
            <span>tattoo · atelier · since 2026</span>
            <span style={{ color: palette.accent }}>✦</span>
          </div>
          <h1
            className="mt-3 text-5xl italic md:text-6xl"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontWeight: 500,
              letterSpacing: "0.02em",
            }}
          >
            Inkline.
          </h1>
          <nav
            className="mt-6 flex justify-center gap-7 text-[11px] uppercase tracking-[0.3em]"
            style={{ fontFamily: "var(--font-space-mono)", color: palette.muted }}
          >
            <a href="#" className="hover:text-[var(--fg)]" style={{ color: palette.fg }}>flash</a>
            <a href="#">sleeves</a>
            <a href="#">packs</a>
            <a href="#">artists</a>
            <a href="#">ritual</a>
            <a href="#">archive</a>
          </nav>
        </div>
      </header>

      {/* Hero — flash sheet inspired */}
      <section
        className="border-b"
        style={{
          borderColor: palette.border,
          background: palette.parchment,
        }}
      >
        <div className="mx-auto grid max-w-7xl gap-16 px-8 py-24 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p
              className="text-[10px] uppercase tracking-[0.4em]"
              style={{
                color: palette.accent,
                fontFamily: "var(--font-space-mono)",
              }}
            >
              chapter I — the awakening
            </p>
            <h2
              className="mt-6 text-5xl leading-[1.05] md:text-7xl"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontWeight: 500,
              }}
            >
              <em>Wear</em> the mark.
              <br />
              <span style={{ color: palette.accent }}>Lose</span> it.
              <br />
              <em>Wear</em> another.
            </h2>
            <p
              className="mt-8 max-w-md text-base leading-relaxed"
              style={{ color: palette.muted }}
            >
              Biljno jagua mastilo. Razvija se u tišini 24 sata, traje dve
              nedelje, nestaje bez traga. Kao tetovaža, ali bez doživotne
              presude.
            </p>
            <div className="mt-10 flex items-center gap-6">
              <a
                href="#"
                className="border-b pb-1 text-xs uppercase tracking-[0.3em]"
                style={{
                  borderColor: palette.fg,
                  fontFamily: "var(--font-space-mono)",
                }}
              >
                ENTER THE FLASH →
              </a>
              <a
                href="#"
                className="text-xs uppercase tracking-[0.3em]"
                style={{
                  color: palette.muted,
                  fontFamily: "var(--font-space-mono)",
                }}
              >
                read the ritual
              </a>
            </div>
          </div>
          <div
            className="relative aspect-[3/4] md:col-span-5 border"
            style={{
              borderColor: palette.border,
              background: "#231f1a",
            }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center text-xs italic"
              style={{ color: palette.muted }}
            >
              [ vintage flash sheet · ruka, zmija, mesec ]
            </div>
            <div
              className="absolute bottom-3 left-3 right-3 flex justify-between border-t pt-2 text-[9px] uppercase tracking-widest"
              style={{
                borderColor: palette.muted,
                color: palette.muted,
                fontFamily: "var(--font-space-mono)",
              }}
            >
              <span>plate / I</span>
              <span>MMXXVI</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured products — index-style */}
      <section
        className="border-b"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto max-w-7xl px-8 py-20">
          <div className="mb-14 flex items-end justify-between border-b pb-6" style={{ borderColor: palette.border }}>
            <div>
              <p
                className="text-[10px] uppercase tracking-[0.4em]"
                style={{
                  color: palette.accent,
                  fontFamily: "var(--font-space-mono)",
                }}
              >
                Index
              </p>
              <h2
                className="mt-3 text-4xl italic md:text-5xl"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontWeight: 500,
                }}
              >
                The flash sheet, spring.
              </h2>
            </div>
            <a
              href="#"
              className="text-[11px] uppercase tracking-[0.3em] underline underline-offset-8"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              all 12 plates →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {products.map((p, i) => (
              <article key={p.title}>
                <div
                  className="relative aspect-[3/4] border"
                  style={{
                    borderColor: palette.border,
                    background: palette.parchment,
                  }}
                >
                  <div
                    className="absolute left-3 top-3 text-[10px] uppercase tracking-widest"
                    style={{
                      color: palette.muted,
                      fontFamily: "var(--font-space-mono)",
                    }}
                  >
                    plate / {String(i + 1).padStart(2, "0")}
                  </div>
                  <div
                    className="absolute inset-0 flex items-center justify-center text-xs italic"
                    style={{ color: palette.muted }}
                  >
                    [ {p.title} ]
                  </div>
                  <div
                    className="absolute bottom-3 right-3 text-[10px] uppercase tracking-widest"
                    style={{
                      color: palette.muted,
                      fontFamily: "var(--font-space-mono)",
                    }}
                  >
                    {p.year}
                  </div>
                </div>
                <div
                  className="mt-4 flex items-baseline justify-between"
                  style={{ borderColor: palette.border }}
                >
                  <h3
                    className="text-2xl italic"
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontWeight: 500,
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="text-xs uppercase tracking-widest"
                    style={{ fontFamily: "var(--font-space-mono)" }}
                  >
                    {p.price} RSD
                  </p>
                </div>
                <p
                  className="mt-1 text-[10px] uppercase tracking-[0.25em]"
                  style={{
                    color: palette.muted,
                    fontFamily: "var(--font-space-mono)",
                  }}
                >
                  {p.note} · ink by {p.artist}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial pull */}
      <section
        className="border-b"
        style={{
          borderColor: palette.border,
          background: palette.parchment,
        }}
      >
        <div className="mx-auto max-w-3xl px-8 py-28 text-center">
          <p
            className="text-[10px] uppercase tracking-[0.4em]"
            style={{
              color: palette.accent,
              fontFamily: "var(--font-space-mono)",
            }}
          >
            field notes · I.iv
          </p>
          <p
            className="mt-8 text-3xl italic leading-[1.3] md:text-4xl"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontWeight: 400,
            }}
          >
            “Stranci pitaju da li je prava. Razvila se za noć — duboka
            plavo-crna boja, kao nešto što je oduvek tu. Pa nestane.{" "}
            <span style={{ color: palette.accent }}>Tačno.</span>”
          </p>
          <p
            className="mt-8 text-[11px] uppercase tracking-[0.3em]"
            style={{
              color: palette.muted,
              fontFamily: "var(--font-space-mono)",
            }}
          >
            — Luka S., verified, BG
          </p>
        </div>
      </section>

      {/* Three rituals */}
      <section className="border-b" style={{ borderColor: palette.border }}>
        <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-3">
          {[
            ["I.", "Naneti", "Pritisni 60 sekundi. Čista, suva koža. Bez ulja."],
            ["II.", "Sačekati", "Boja se razvija u tišini, 24 do 48 sati."],
            ["III.", "Nositi", "Dve nedelje. Onda nestaje, kao da nije bilo."],
          ].map(([n, title, desc]) => (
            <div
              key={n}
              className="border-r p-10 last:border-r-0 md:p-14"
              style={{ borderColor: palette.border }}
            >
              <p
                className="text-2xl"
                style={{
                  color: palette.accent,
                  fontFamily: "var(--font-cormorant)",
                  fontWeight: 500,
                }}
              >
                {n}
              </p>
              <h3
                className="mt-3 text-3xl italic"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontWeight: 500,
                }}
              >
                {title}
              </h3>
              <p
                className="mt-4 text-sm leading-relaxed"
                style={{ color: palette.muted }}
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
          className="mx-auto flex max-w-7xl flex-col gap-2 px-8 py-10 text-[10px] uppercase tracking-[0.3em] md:flex-row md:items-center md:justify-between"
          style={{
            color: palette.muted,
            fontFamily: "var(--font-space-mono)",
          }}
        >
          <p>© MMXXVI inkline · underground preview</p>
          <p>ALIMS · made in Belgrade · for sensitive skin</p>
        </div>
      </footer>
    </div>
  );
}
