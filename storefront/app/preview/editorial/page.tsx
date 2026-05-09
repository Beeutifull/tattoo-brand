import Link from "next/link";

const palette = {
  bg: "#FFFFFF",
  fg: "#0A0A0A",
  accent: "#C9462E",
  muted: "#666666",
  border: "#E5E5E5",
};

const products = [
  { title: "Serpent", price: "1.490", artist: "M. Petrović" },
  { title: "Thorn Wrap", price: "2.990", artist: "Jana K." },
  { title: "Starter Pack · 5", price: "3.990", artist: "" },
];

export default function EditorialPreview() {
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
        className="w-full text-center text-[11px] tracking-[0.2em]"
        style={{ background: palette.fg, color: palette.bg }}
      >
        <div className="px-6 py-2 uppercase">
          Free delivery over 5.000 rsd · 1–2 day shipping · cash on delivery
        </div>
      </div>

      {/* Header */}
      <header
        className="border-b"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-5">
          <Link
            href="/preview"
            className="text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: palette.muted }}
          >
            ← back
          </Link>
          <nav className="hidden gap-8 text-xs font-semibold uppercase tracking-widest md:flex">
            {["Shop", "Singles", "Sleeves", "Packs"].map((x) => (
              <a key={x} href="#" className="hover:opacity-50">
                {x}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-6 text-xs font-semibold uppercase tracking-widest">
            <a href="#">Search</a>
            <a href="#">Bag (0)</a>
          </div>
        </div>
      </header>

      {/* Hero — Glossier-style giant brand name overlay */}
      <section className="relative">
        <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[21/9]">
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${palette.fg} 0%, #2a2a2a 100%)`,
            }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center text-xs"
              style={{ color: "#ffffff44" }}
            >
              [ full-bleed lifestyle photo ]
            </div>
          </div>

          <h1
            className="absolute -bottom-4 left-0 right-0 text-center font-normal leading-none"
            style={{
              color: palette.bg,
              fontFamily: "var(--font-dm-serif)",
              fontSize: "clamp(80px, 18vw, 280px)",
              letterSpacing: "-0.04em",
            }}
          >
            inkline.
          </h1>
        </div>
      </section>

      {/* Sub hero */}
      <section className="mx-auto max-w-3xl px-6 pb-20 pt-32 text-center">
        <p
          className="text-xs font-semibold uppercase tracking-[0.3em]"
          style={{ color: palette.accent }}
        >
          tetovaže što traju
        </p>
        <h2
          className="mt-6 text-4xl leading-tight md:text-6xl"
          style={{ fontFamily: "var(--font-dm-serif)" }}
        >
          You will be looked at.
        </h2>
        <p
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed"
          style={{ color: palette.muted }}
        >
          EU-sertifikovani jagua transferi koji izgledaju kao prava tetovaža —
          bez ožiljaka, bez doživotnog ugovora. 1–2 nedelje, pa nestaje.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button
            className="rounded-none px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition hover:opacity-90"
            style={{ background: palette.fg, color: palette.bg }}
          >
            Shop the drop
          </button>
          <button
            className="rounded-none border-2 px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition hover:bg-zinc-50"
            style={{ borderColor: palette.fg, color: palette.fg }}
          >
            How it works
          </button>
        </div>
      </section>

      {/* Featured products — minimal grid */}
      <section
        className="border-t"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto max-w-[1400px] px-6 py-20">
          <div className="mb-12 flex items-end justify-between">
            <h2
              className="text-3xl md:text-5xl"
              style={{ fontFamily: "var(--font-dm-serif)" }}
            >
              The drop
            </h2>
            <a
              href="#"
              className="text-xs font-semibold uppercase tracking-[0.2em] underline underline-offset-8"
            >
              View all →
            </a>
          </div>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {products.map((p) => (
              <article key={p.title} className="group cursor-pointer">
                <div
                  className="relative aspect-[3/4] overflow-hidden"
                  style={{ background: "#f5f5f5" }}
                >
                  <div
                    className="absolute inset-0 flex items-center justify-center text-xs"
                    style={{ color: palette.muted }}
                  >
                    [ {p.title} ]
                  </div>
                </div>
                <div className="mt-5 flex items-baseline justify-between">
                  <h3
                    className="text-xl"
                    style={{ fontFamily: "var(--font-dm-serif)" }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-widest">
                    {p.price} rsd
                  </p>
                </div>
                {p.artist && (
                  <p
                    className="mt-1 text-xs uppercase tracking-widest"
                    style={{ color: palette.muted }}
                  >
                    by {p.artist}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section
        className="border-t"
        style={{
          borderColor: palette.border,
          background: "#fafafa",
        }}
      >
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <p
            className="text-3xl leading-tight md:text-5xl"
            style={{ fontFamily: "var(--font-dm-serif)" }}
          >
            <span style={{ color: palette.accent }}>“</span>
            Got asked twice if it was real. Color came in dark blue-black after
            36 hours.
            <span style={{ color: palette.accent }}>”</span>
          </p>
          <p
            className="mt-6 text-xs font-semibold uppercase tracking-[0.25em]"
            style={{ color: palette.muted }}
          >
            — Luka S., verified buyer
          </p>
        </div>
      </section>

      {/* How it works */}
      <section
        className="border-t"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto max-w-[1400px] px-6 py-20">
          <h2
            className="mb-12 text-3xl md:text-5xl"
            style={{ fontFamily: "var(--font-dm-serif)" }}
          >
            How it works.
          </h2>
          <div className="grid gap-12 md:grid-cols-3">
            {[
              ["01", "Apply", "Press onto clean dry skin. 60 seconds."],
              ["02", "Develop", "Color deepens over 24–48 hours."],
              ["03", "Wear", "Lasts 1–2 weeks, fades naturally."],
            ].map(([n, title, desc]) => (
              <div key={n}>
                <p
                  className="text-xs font-semibold uppercase tracking-[0.3em]"
                  style={{ color: palette.accent }}
                >
                  {n}
                </p>
                <h3
                  className="mt-3 text-3xl"
                  style={{ fontFamily: "var(--font-dm-serif)" }}
                >
                  {title}
                </h3>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: palette.muted }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-6 py-12 text-xs uppercase tracking-widest md:flex-row md:items-center md:justify-between">
          <p style={{ color: palette.muted }}>
            © 2026 INKLINE — Editorial preview
          </p>
          <p style={{ color: palette.muted }}>ALIMS notified · Made in Serbia</p>
        </div>
      </footer>
    </div>
  );
}
