import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "border-b border-border pb-10 md:pb-14",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
          / {eyebrow}
        </p>
      )}
      <h1 className="font-heading text-5xl uppercase leading-[0.95] tracking-[0.02em] md:text-7xl">
        {title}
      </h1>
      {description && (
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </header>
  );
}
