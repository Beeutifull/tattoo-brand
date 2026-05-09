"use client";

import { ChevronDown } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Cena ↑" },
  { value: "price-desc", label: "Cena ↓" },
  { value: "newest", label: "Najnovije" },
] as const;

export function SortDropdown() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const current = sp.get("sort") ?? "featured";
  const currentLabel = OPTIONS.find((o) => o.value === current)?.label ?? "Featured";

  const change = (value: string) => {
    const params = new URLSearchParams(sp.toString());
    if (value === "featured") params.delete("sort");
    else params.set("sort", value);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            className="rounded-none border border-border bg-card px-4 py-2 font-mono text-[10px] uppercase tracking-[0.25em]"
          />
        }
      >
        SORT: {currentLabel} <ChevronDown className="ml-1 size-3" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="rounded-none border-border bg-background"
      >
        {OPTIONS.map((opt) => (
          <DropdownMenuItem
            key={opt.value}
            onClick={() => change(opt.value)}
            className={
              "rounded-none font-mono text-[11px] uppercase tracking-[0.2em] " +
              (opt.value === current ? "bg-primary text-primary-foreground" : "")
            }
          >
            {opt.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

