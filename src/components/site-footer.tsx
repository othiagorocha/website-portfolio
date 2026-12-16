import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { resumePath, site, visibleSocials } from "@/lib/site";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const social = await getTranslations("social");
  const locale = (await getLocale()) as AppLocale;

  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-foreground">{site.name}</p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {t("role")} · {t("location")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {visibleSocials().map((item) => (
            <a
              key={item.id}
              href={item.href}
              {...(item.href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
              className="transition-colors hover:text-foreground"
            >
              {social(item.id)}
            </a>
          ))}
          <a
            href={resumePath(locale)}
            download
            className="transition-colors hover:text-foreground"
          >
            {nav("resume")}
          </a>
          <Link href="/contact" className="transition-colors hover:text-foreground">
            {nav("contact")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
