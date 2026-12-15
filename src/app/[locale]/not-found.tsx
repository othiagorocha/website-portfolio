import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/section";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <Container className="py-28">
      <h1 className="text-4xl font-medium tracking-tight">{t("title")}</h1>
      <p className="mt-4 text-muted-foreground">{t("body")}</p>
      <Link
        href="/"
        className="mt-8 inline-flex text-sm text-brand transition-colors hover:text-brand-hover"
      >
        {t("link")}
      </Link>
    </Container>
  );
}
