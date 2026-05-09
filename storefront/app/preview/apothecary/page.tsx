import Link from "next/link";

const palette = {
  bg: "#FFFEF2",
  fg: "#1F1F1A",
  muted: "#6B6B62",
  accent: "#3D4A2F",
  card: "#F5F1E0",
  border: "#D9D6C8",
};

const products = [
  { title: "Serpent", price: "1.490", artist: "M. Petrović", note: "Fine line · jagua" },
  { title: "Thorn Wrap", price: "2.990", artist: "Jana K.", note: "Half-sleeve · blackwork" },
  { title: "Starter Pack · 5", price: "3.990", artist: "", note: "Mixed singles" },
];

export default function ApothecaryPreview() {
  return (
    <div
      style={{
        background: palette.bg,
        color: palette.fg,
        fontFamily: "var(--font-inter)",
      }}
      className="min-h-screen"
    >
      {/* Header — minimal floating */}
      <header
        className="border-b"
        style={{ borderColor: palette.border, background: palette.bg }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
          <Link
            href="/preview"
            className="text-xs uppercase tracking-[0.2em]"
            style={{ color: palette.muted }}
          >
            ← back
          </Link>
          <span
            className="text-xl tracking-[0.4em]"
            style={{
              fontFamily: "var(--font-eb-garamond)",
              color: palette.fg,
              fontStyle: "italic",
            }}
          >
            Inkline.
          </span>
          <nav className="hidden gap-7 text-xs uppercase tracking-widest md:flex">
            {["Stores", "Search", "Account", "Bag"].map((x) => (
              <a key={x} href="#" className="hover:opacity-50">
                {x}
              </a>
            ))}
          </nav>
        </div>
        <div
          className="border-t"
          style={{ borderColor: palette.border }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-8 py-3 text-xs uppercase tracking-[0.25em]">
            {["Tetovaže", "Rukavi", "Paketi", "Kako se nanosi", "Umetnici", "Dnevnik"].map((x) => (
              <a key={x} href="#" className="hover:opacity-50">
                {x}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Hero — full bleed muted photo with classic typography overlay */}
      <section className="relative">
        <div
          className="relative aspect-[16/9] w-full overflow-hidden md:aspect-[21/8]"
          style={{ background: palette.card }}
        >
          <div
            className="absolute inset-0 flex items-center justify-center text-xs italic"
            style={{ color: palette.muted }}
          >
            [ still-life: ruka, biljke, transfer paket ]
          </div>
        </div>
        <div className="mx-auto max-w-3xl px-8 py-20 text-center">
          <p
            className="text-xs uppercase tracking-[0.4em]"
            style={{ color: palette.muted }}
          >
            in their element
          </p>
          <h1
            className="mt-8 text-4xl italic leading-tight md:text-6xl"
            style={{
              fontFamily: "var(--font-eb-garamond)",
              fontWeight: 400,
            }}
          >
            Privremeni ritual,
            <br />
            ne doživotna obaveza.
          </h1>
          <p
            className="mx-auto mt-8 max-w-xl text-base leading-relaxed"
            style={{ color: palette.muted }}
          >
            Biljni jagua transferi sa Balkana, sertifikovani po EU
            kozmetičkom standardu. Razvijaju se 24h, traju do dve nedelje, nestaju
            bez traga.
          </p>
          <div
            className="mx-auto mt-10 flex w-fit items-center gap-2 border-b pb-1.5 text-xs uppercase tracking-[0.3em]"
            style={{ borderColor: palette.fg }}
          >
            <a href="#" className="hover:opacity-60">
              otkrij kolekciju
            </a>
            <span>→</span>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section
        className="border-t"
        style={{ borderColor: palette.border }}
      >
        <div className="mx-auto max-w-7xl px-8 py-20">
          <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p
                className="text-xs uppercase tracking-[0.3em]"
                style={{ color: palette.muted }}
              >
                this season
              </p>
              <h2
                className="mt-4 text-4xl italic leading-tight md:text-5xl"
                style={{
                  fontFamily: "var(--font-eb-garamond)",
                  fontWeight: 400,
                }}
              >
                Ritual u tri komada.
              </h2>
            </div>
            <p
              className="max-w-md text-sm leading-relaxed md:justify-self-end"
              style={{ color: palette.muted }}
            >
              Tri tihe esencije iz prolećne kolekcije — pažljivo nacrtane,
              štampane u malim serijama, testirane na koži pre slanja.
            </p>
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
                </div>
                <div className="mt-5">
                  <h3
                    className="text-xl italic"
                    style={{
                      fontFamily: "var(--font-eb-garamond)",
                      fontWeight: 400,
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="mt-1 text-xs uppercase tracking-widest"
                    style={{ color: palette.muted }}
                  >
                    {p.note}
                    {p.artist && ` · ${p.artist}`}
                  </p>
                  <p className="mt-4 text-sm">{p.price} RSD</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial split */}
      <section
        className="border-t"
        style={{
          borderColor: palette.border,
          background: palette.card,
        }}
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-8 py-24 md:grid-cols-2 md:items-center">
          <div
            className="aspect-[4/5] w-full"
            style={{ background: palette.accent + "22" }}
          >
            <div
              className="flex h-full items-center justify-center text-xs italic"
              style={{ color: palette.muted }}
            >
              [ macro: razvoj boje 24h ]
            </div>
          </div>
          <div>
            <p
              className="text-xs uppercase tracking-[0.3em]"
              style={{ color: palette.muted }}
            >
              the science
            </p>
            <h2
              className="mt-4 text-3xl italic leading-tight md:text-5xl"
              style={{
                fontFamily: "var(--font-eb-garamond)",
                fontWeight: 400,
              }}
            >
              Boja koja se razvija.
            </h2>
            <p
              className="mt-6 max-w-md text-base leading-relaxed"
              style={{ color: palette.muted }}
            >
              Genipa americana — voće iz Južne Amerike — oksidira u kontaktu sa
              kožom i razvija se u duboku plavo-crnu boju tokom 24 do 48 sati.
              Bez igala, bez ugovora, bez ožiljaka.
            </p>
            <div
              className="mt-8 flex w-fit items-center gap-2 border-b pb-1.5 text-xs uppercase tracking-[0.3em]"
              style={{ borderColor: palette.fg, color: palette.fg }}
            >
              <a href="#">pročitaj više</a>
              <span>→</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t"
        style={{ borderColor: palette.border, background: palette.bg }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-8 py-12 text-xs uppercase tracking-[0.2em] md:flex-row md:items-center md:justify-between">
          <p style={{ color: palette.muted }}>
            © 2026 Inkline — Apothecary preview
          </p>
          <p style={{ color: palette.muted }}>
            Notifikovano kod ALIMS-a · Made in Belgrade
          </p>
        </div>
      </footer>
    </div>
  );
}
