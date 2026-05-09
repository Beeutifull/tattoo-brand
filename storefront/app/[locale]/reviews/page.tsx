import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";

type Props = { params: Promise<{ locale: string }> };

const reviews = [
  {
    id: "01",
    author: "Mila T.",
    rating: 5,
    title: "Held up at the beach",
    body: "Wore Serpent on my forearm for 12 days through pool, sweat and shower. Fade was even.",
  },
  {
    id: "02",
    author: "Luka S.",
    rating: 5,
    title: "Looks like the real thing",
    body: "Got asked twice if it was real. Color came in dark blue-black after about 36 hours.",
  },
  {
    id: "03",
    author: "Ivana M.",
    rating: 4,
    title: "Beautiful but plan ahead",
    body: "Apply the night before — it really takes a day to develop. Worth it though.",
  },
];

export default async function ReviewsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const t = useTranslations("marketing");
  return (
    <div className="mx-auto max-w-[1500px] px-6 py-16 md:px-10">
      <PageHeader
        eyebrow={t("reviewsEyebrow")}
        title={t("reviewsTitle")}
        description={t("reviewsDesc")}
        className="mb-12"
      />

      <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
        {reviews.map((r) => (
          <article key={r.id} className="bg-background p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
              /{r.id}
            </p>
            <div className="mt-4 flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={
                    i < r.rating
                      ? "size-4 fill-primary text-primary"
                      : "size-4 text-muted-foreground"
                  }
                />
              ))}
            </div>
            <h3 className="mt-3 font-heading text-2xl uppercase tracking-[0.02em]">
              {r.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em]">
              — {r.author}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
