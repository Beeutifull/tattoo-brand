import { useTranslations } from "next-intl";

export function AnnouncementBar() {
  const t = useTranslations();
  const message = t("announcement");

  return (
    <div className="overflow-hidden border-b border-background bg-primary text-primary-foreground">
      <div className="marquee-track py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.3em]">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="px-6 whitespace-nowrap">
            {"// "}{message}
          </span>
        ))}
      </div>
    </div>
  );
}
