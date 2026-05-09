"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("product");
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-32 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">
        {t("notFoundTitle")}
      </h1>
      <p className="mt-3 text-muted-foreground">{t("notFoundDesc")}</p>
      <Button render={<Link href="/shop" />} className="mt-6">
        {t("backToShop")}
      </Button>
    </div>
  );
}
