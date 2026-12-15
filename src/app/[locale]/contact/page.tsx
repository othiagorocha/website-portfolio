import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { Container, Eyebrow } from "@/components/section";
import { buildMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/lib/locale";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, "contact", "/contact");
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await resolveLocale(params);
  const t = await getTranslations("contact");

  return (
    <Container className="grid gap-16 py-20 md:py-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)]">
      <Reveal>
      <div>
        <Eyebrow>{t("label")}</Eyebrow>
        <h1 className="mt-4 max-w-md text-4xl leading-tight font-medium tracking-tight text-balance sm:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">{t("body")}</p>
        <a
          href={`mailto:${site.email}`}
          className="mt-6 inline-flex font-mono text-sm text-brand transition-colors hover:text-brand-hover"
        >
          {site.email}
        </a>
      </div>
      </Reveal>
      <Reveal from="side">
        <ContactForm />
      </Reveal>
    </Container>
  );
}
