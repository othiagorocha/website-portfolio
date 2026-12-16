import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/reveal";
import { Container, Eyebrow } from "@/components/section";
import { buildMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/lib/locale";
import { site } from "@/lib/site";

const projects = {
  meetai: {
    namespace: "meetai",
    meta: "meetai",
    href: site.links.meetai,
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "tRPC",
      "Better Auth",
      "Polar",
      "Stream Video",
      "OpenAI",
      "Inngest",
    ],
  },
  "cia-vamu": {
    namespace: "ciaVamu",
    meta: "ciaVamu",
    href: site.links.ciaVamu,
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "tRPC",
      "TanStack Query",
      "Better Auth",
      "Supabase Storage",
      "Tailwind CSS",
      "Zod",
    ],
  },
} as const;

type ProjectSlug = keyof typeof projects;
type Step = { title: string; body: string };

function isProjectSlug(slug: string): slug is ProjectSlug {
  return slug in projects;
}

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug, ...localeParams } = await params;
  const locale = await resolveLocale(Promise.resolve(localeParams));

  if (!isProjectSlug(slug)) {
    return {};
  }

  return buildMetadata(locale, projects[slug].meta, `/projects/${slug}`);
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug, ...localeParams } = await params;
  await resolveLocale(Promise.resolve(localeParams));

  if (!isProjectSlug(slug)) {
    notFound();
  }

  const project = projects[slug];
  const t = await getTranslations(project.namespace);
  const points = t.raw("points") as string[];
  const steps = t.raw("steps") as Step[];

  return (
    <Container className="py-20 md:py-28">
      <Reveal>
      <Link
        href="/projects"
        className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        {t("back")}
      </Link>
      <Eyebrow>{t("kicker")}</Eyebrow>
      <h1 className="mt-4 text-4xl font-medium tracking-tight sm:text-6xl">
        {t("title")}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {t("lede")}
      </p>
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex flex-col gap-1 text-sm text-brand transition-colors hover:text-brand-hover"
      >
        {t("visit")}
        <span className="font-mono text-xs text-muted-foreground">
          {new URL(project.href).host}
        </span>
      </a>
      </Reveal>

      <Reveal>
      <div className="mt-12">
        <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          {t("stackLabel")}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      </Reveal>

      <Reveal>
      <section className="mt-16 border-t border-border pt-10">
        <h2 className="text-2xl font-medium tracking-tight">{t("builtLabel")}</h2>
        <ul className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
          {points.map((point) => (
            <li key={point} className="border-l border-border pl-4">
              {point}
            </li>
          ))}
        </ul>
      </section>
      </Reveal>

      <section className="mt-16 border-t border-border pt-10">
        <h2 className="text-2xl font-medium tracking-tight">{t("flowLabel")}</h2>
        <ol className="mt-8 max-w-3xl">
          {steps.map((step, index) => (
            <Reveal
              key={step.title}
              as="li"
              delay={index * 0.06}
              className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-border py-6"
            >
              <span className="font-mono text-xs text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>
    </Container>
  );
}
