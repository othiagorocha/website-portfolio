import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

type PageKey = "home" | "about" | "projects" | "meetai" | "ciaVamu" | "contact";

export async function buildMetadata(
  locale: string,
  key: PageKey,
  path: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = key === "home" ? t("title") : t(`${key}Title`);
  const description =
    key === "home" ? t("description") : t(`${key}Description`);

  return {
    title: key === "home" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: Object.fromEntries(
        routing.locales.map((item) => [item, `/${item}${path}`]),
      ),
    },
    openGraph: {
      title,
      description,
      locale: locale === "pt-BR" ? "pt_BR" : "en_US",
      type: "website",
    },
  };
}
