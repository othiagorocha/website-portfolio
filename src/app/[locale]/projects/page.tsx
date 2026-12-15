import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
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
  return buildMetadata(locale, "projects", "/projects");
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await resolveLocale(params);
  const t = await getTranslations("projects");
  const work = await getTranslations("work");

  return (
    <Container className="py-20 md:py-28">
      <Reveal>
        <Eyebrow>{t("label")}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-medium tracking-tight text-balance sm:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{t("body")}</p>
      </Reveal>
      <Reveal>
      <article className="mt-16 border-t border-border pt-10">
        <p className="font-mono text-xs text-muted-foreground">
          MeetAI · Next.js · TypeScript · PostgreSQL
        </p>
        <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-tight text-balance">
          {work("title")}
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          {work("body")}
        </p>
        <div className="mt-8 flex flex-wrap items-start gap-x-8 gap-y-4">
          <Link
            href="/projects/meetai"
            className="text-sm text-brand transition-colors hover:text-brand-hover"
          >
            {t("link")}
          </Link>
          <a
            href={site.links.meetai}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-col gap-1 text-sm text-brand transition-colors hover:text-brand-hover"
          >
            {t("visit")}
            <span className="font-mono text-xs text-muted-foreground">
              {new URL(site.links.meetai).host}
            </span>
          </a>
        </div>
      </article>
      </Reveal>
    </Container>
  );
}
