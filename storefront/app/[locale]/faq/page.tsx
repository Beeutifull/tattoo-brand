import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHeader } from "@/components/page-header";

type Props = { params: Promise<{ locale: string }> };

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Content />;
}

function Content() {
  const tMarketing = useTranslations("marketing");
  const tFaq = useTranslations("faq");
  const items = [1, 2, 3, 4, 5, 6, 7] as const;
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10">
      <PageHeader
        eyebrow={tMarketing("faqEyebrow")}
        title={tMarketing("faqTitle")}
        description={tMarketing("faqDesc")}
        className="mb-12"
      />
      <Accordion className="w-full border-y border-border">
        {items.map((i) => (
          <AccordionItem key={i} value={`q-${i}`} className="border-b border-border last:border-b-0">
            <AccordionTrigger className="font-heading text-2xl uppercase tracking-[0.02em]">
              {tFaq(`q${i}`)}
            </AccordionTrigger>
            <AccordionContent className="font-mono text-[12px] leading-relaxed tracking-wider text-muted-foreground">
              {tFaq(`a${i}`)}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
