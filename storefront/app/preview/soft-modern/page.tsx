import Link from "next/link";

const palette = {
  bg: "#F8EDEB",
  fg: "#1A2D45",
  accent: "#E8967A",
  card: "#FFFFFF",
  muted: "#7B7B7B",
};

const products = [
  { title: "Serpent", price: "1.490", img: "/products/placeholder.svg", artist: "M. Petrović" },
  { title: "Thorn Wrap", price: "2.990", img: "/products/placeholder.svg", artist: "Jana K." },
  { title: "Starter Pack · 5", price: "3.990", img: "/products/placeholder.svg", artist: "" },
];

export default function SoftModernPreview() {
  return (
    <div
      style={{
        background: palette.bg,
        color: palette.fg,
        fontFamily: "var(--font-albert)",
      }}
      className="min-h-screen"
    >
      {/* Top bar */}
      <div
        className="w-full text-center text-xs tracking-wide"
        style={{ background: palette.fg, color: palette.bg }}
      >
        <div className="mx-auto max-w-7xl px-6 py-2.5">
          Besplatna dostava preko 5.000 RSD · 1–2 dana po Srbiji · Pouzeće
        </div>
      </div>

      {/* Header */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link
          href="/preview"
          className="text-xs font-semibold uppercase tracking-[0.2em]"
          style={{ color: palette.muted }}
        >
          ← back
        </Link>
        <span
          className="text-2xl font-semibold tracking-[0.2em]"
          style={{ color: palette.fg }}
        >
          INKLINE
        </span>
        <nav className="hidden gap-6 text-sm md:flex">
          {["Prodavnica", "Kako radi", "Umetnici", "Korpa"].map((x) => (
            <a key={x} href="#" className="hover:opacity-70">
              {x}
            </a>
          ))}
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-8 md:grid-cols-2 md:items-center md:py-20">
        <div className="flex flex-col gap-6">
          <span
            className="text-xs font-semibold uppercase tracking-[0.25em]"
            style={{ color: palette.accent }}
          >
            Nova kolekcija · Proleće
          </span>
          <h1 className="text-5xl font-medium leading-[1.05] tracking-tight md:text-6xl">
            Tetovaže što
            <br />
            traju{" "}
            <em
              className="not-italic"
              style={{ color: palette.accent }}
            >
              tačno
            </em>
            <br />
            koliko treba.
          </h1>
          <p
            className="max-w-md text-base leading-relaxed md:text-lg"
            style={{ color: palette.muted }}
          >
            EU-sertifikovani jagua transferi. Razvijaju se 24h, traju 1–2 nedelje,
            bledi prirodno. Šaljemo iz Beograda za jedan dan.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <button
              className="rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition hover:opacity-90"
              style={{ background: palette.accent, color: palette.card }}
            >
              Pogledaj kolekciju →
            </button>
            <button
              className="rounded-full border-2 px-7 py-3.5 text-sm font-semibold tracking-wide transition hover:opacity-70"
              style={{ borderColor: palette.fg, color: palette.fg }}
            >
              Kako se nanosi
            </button>
          </div>
        </div>
        <div
          className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl"
          style={{ background: palette.accent + "33" }}
        >
          <div
            className="absolute inset-0 flex items-center justify-center text-xs"
            style={{ color: palette.fg + "66" }}
          >
            [ lifestyle photo · ruka sa transferom ]
          </div>
          <div
            className="absolute bottom-6 left-6 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider backdrop-blur"
            style={{ background: palette.bg + "CC", color: palette.fg }}
          >
            ★ 4.8 · 218 recenzija
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section
        className="border-y"
        style={{ borderColor: palette.fg + "22", background: palette.bg }}
      >
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 text-sm md:grid-cols-3">
          {[
            ["🌿", "Biljno mastilo", "Jagua + genipin reaktivno"],
            ["🛡", "Sertifikovano", "Notifikovano kod ALIMS-a"],
            ["📦", "1–2 dana po Srbiji", "Plaćanje pouzećem"],
          ].map(([icon, title, desc]) => (
            <div key={title} className="flex items-start gap-3">
              <span className="text-lg">{icon}</span>
              <div>
                <p className="font-semibold">{title}</p>
                <p style={{ color: palette.muted }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[0.25em]"
              style={{ color: palette.accent }}
            >
              Trenutna kolekcija
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight md:text-4xl">
              Lineup ove nedelje
            </h2>
          </div>
          <a
            href="#"
            className="hidden text-sm font-semibold uppercase tracking-widest underline underline-offset-4 md:block"
          >
            Vidi sve →
          </a>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {products.map((p) => (
            <article key={p.title} className="group">
              <div
                className="relative aspect-[4/5] overflow-hidden rounded-2xl"
                style={{ background: palette.accent + "22" }}
              >
                <div
                  className="absolute inset-0 flex items-center justify-center text-xs"
                  style={{ color: palette.fg + "55" }}
                >
                  [ {p.title} ]
                </div>
              </div>
              <div className="mt-4 flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-medium">{p.title}</h3>
                  {p.artist && (
                    <p className="text-xs" style={{ color: palette.muted }}>
                      {p.artist}
                    </p>
                  )}
                </div>
                <p className="text-base font-medium">{p.price} RSD</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section
        className="border-t"
        style={{ borderColor: palette.fg + "22" }}
      >
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 max-w-xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.25em]"
              style={{ color: palette.accent }}
            >
              Tri koraka
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight md:text-4xl">
              Naneti, sačekati, nositi.
            </h2>
          </div>
          <ol className="grid gap-8 md:grid-cols-3">
            {[
              ["01", "Nanesi", "Pritisni na čistu kožu 60 sekundi."],
              ["02", "Sačekaj", "Boja se razvija 24–48 sati."],
              ["03", "Nosi", "Traje 1–2 nedelje, bledi prirodno."],
            ].map(([n, title, desc]) => (
              <li
                key={n}
                className="rounded-2xl p-8"
                style={{ background: palette.card }}
              >
                <p
                  className="text-xs font-semibold tracking-widest"
                  style={{ color: palette.accent }}
                >
                  {n}
                </p>
                <h3 className="mt-3 text-2xl font-medium">{title}</h3>
                <p className="mt-3 text-sm" style={{ color: palette.muted }}>
                  {desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t"
        style={{ borderColor: palette.fg + "22" }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 text-xs md:flex-row md:items-center md:justify-between">
          <p style={{ color: palette.muted }}>
            © 2026 INKLINE — Soft Modern preview
          </p>
          <p style={{ color: palette.muted }}>
            Notifikovano kod ALIMS-a · Za osetljivu kožu
          </p>
        </div>
      </footer>
    </div>
  );
}
