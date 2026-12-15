"use client";

import { useLocale, useTranslations } from "next-intl";
import type { AppLocale } from "@/i18n/routing";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "cn";

export function LocaleSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("nav");
  const next: AppLocale = locale === "en" ? "pt-BR" : "en";
  const languageName = next === "en" ? t("english") : t("portuguese");

  return (
    <button
      type="button"
      className={cn(
        "font-mono text-xs tracking-wide text-muted-foreground transition-colors hover:text-foreground",
        className,
      )}
      aria-label={t("switchLanguage", { language: languageName })}
      onClick={() => {
        const hash = window.location.hash;
        router.replace(`${pathname}${hash}`, { locale: next });
      }}
    >
      {locale === "en" ? "PT" : "EN"}
    </button>
  );
}
