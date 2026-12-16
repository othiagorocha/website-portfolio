import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/reveal";
import { Container, Eyebrow } from "@/components/section";
import { buildMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/lib/locale";
import { site } from "@/lib/site";

type ProjectItem = {
  slug: "cia-vamu" | "meetai";
  kicker: string;
  name: string;
  stack: string;
  title: string;
  body: string;
  visit: string;
};

const hrefs = {
  "cia-vamu": site.links.ciaVamu,
  meetai: site.links.meetai,
} as const;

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
  const items = t.raw("items") as ProjectItem[];

  return (
    <Container className="py-20 md:py-28">
      <Reveal>
        <Eyebrow>{t("label")}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-medium tracking-tight text-balance sm:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{t("body")}</p>
      </Reveal>
      <div className="mt-16">
        {items.map((item, index) => (
          <Reveal key={item.slug} delay={index * 0.08}>
            <article className="border-t border-border py-10">
              <p className="font-mono text-xs text-muted-foreground">
                {item.kicker} · {item.name} · {item.stack}
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-tight text-balance">
                {item.title}
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{item.body}</p>
              <div className="mt-8 flex flex-wrap items-start gap-x-8 gap-y-4">
                <Link
                  href={`/projects/${item.slug}`}
                  className="text-sm text-brand transition-colors hover:text-brand-hover"
                >
                  {t("link")}
                </Link>
                <a
                  href={hrefs[item.slug]}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-col gap-1 text-sm text-brand transition-colors hover:text-brand-hover"
                >
                  {item.visit}
                  <span className="font-mono text-xs text-muted-foreground">
                    {new URL(hrefs[item.slug]).host}
                  </span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
