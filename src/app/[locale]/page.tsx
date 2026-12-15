import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { HeroEditor } from "@/components/hero-editor";
import { Reveal } from "@/components/reveal";
import { Container, Eyebrow } from "@/components/section";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/lib/locale";
import { resumePath, site, visibleSocials } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, "home", "");
}

type Role = {
  company: string;
  title: string;
  period: string;
  points: string[];
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const hero = await getTranslations("hero");
  const social = await getTranslations("social");
  const work = await getTranslations("work");
  const experience = await getTranslations("experience");
  const about = await getTranslations("aboutPreview");
  const contact = await getTranslations("contactCta");
  const roles = experience.raw("roles") as Role[];

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative grid items-center gap-16 py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-28">
          <Reveal>
            <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
              {hero("available")}
            </p>
            <h1 className="mt-6 max-w-xl text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
              {hero("title")}
            </h1>
            <p className="mt-4 text-xl text-foreground sm:text-2xl">{hero("role")}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              {hero("description")}
            </p>
            <ul className="mt-8 flex flex-col gap-2 font-mono text-xs text-muted-foreground sm:flex-row sm:gap-6">
              <li>{hero("based")}</li>
              <li>{hero("timezone")}</li>
              <li>{hero("years")}</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-10 bg-brand px-4 text-brand-foreground hover:bg-brand-hover"
              >
                <Link href="/projects">{hero("viewWork")}</Link>
              </Button>
              <Button asChild variant="outline" className="h-10 px-4">
                <a href={resumePath(locale)} download>
                  {hero("downloadResume")}
                </a>
              </Button>
            </div>
            <ul className="mt-8 flex gap-5 text-sm">
              {visibleSocials().map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {social(item.id)}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <HeroEditor />
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="grid gap-8 py-24 md:grid-cols-[12rem_1fr] md:py-28">
          <Eyebrow>{work("label")}</Eyebrow>
          <div>
            <p className="font-mono text-xs text-muted-foreground">
              {work("kicker")} · MeetAI · Next.js · TypeScript · PostgreSQL
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
              {work("title")}
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              {work("body")}
            </p>
            <div className="mt-8 flex flex-wrap items-start gap-x-8 gap-y-4">
              <Link
                href="/projects/meetai"
                className="text-sm text-brand transition-colors hover:text-brand-hover"
              >
                {work("link")}
              </Link>
              <a
                href={site.links.meetai}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-col gap-1 text-sm text-brand transition-colors hover:text-brand-hover"
              >
                {work("visit")}
                <span className="font-mono text-xs text-muted-foreground">
                  {new URL(site.links.meetai).host}
                </span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section id="experience" className="scroll-mt-20 border-t border-border">
        <Container className="py-24 md:py-28">
          <div className="grid gap-8 md:grid-cols-[12rem_1fr]">
            <Eyebrow>{experience("label")}</Eyebrow>
            <h2 className="max-w-2xl text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
              {experience("title")}
            </h2>
          </div>
          <div className="mt-12">
            {roles.map((role) => (
              <article
                key={role.company}
                className="grid gap-4 border-t border-border py-8 md:grid-cols-[12rem_1fr]"
              >
                <div>
                  <p className="font-mono text-xs text-muted-foreground">{role.period}</p>
                  <p className="mt-2 text-sm">{role.company}</p>
                </div>
                <div>
                  <h3 className="text-lg font-medium">{role.title}</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="grid gap-8 py-24 md:grid-cols-[12rem_1fr] md:py-28">
          <Eyebrow>{about("label")}</Eyebrow>
          <div>
            <h2 className="max-w-2xl text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
              {about("title")}
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              {about("body")}
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex text-sm text-brand transition-colors hover:text-brand-hover"
            >
              {about("link")}
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="grid gap-8 py-24 md:grid-cols-[12rem_1fr] md:py-28">
          <Eyebrow>{contact("label")}</Eyebrow>
          <div>
            <h2 className="max-w-2xl text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
              {contact("title")}
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              {contact("body")}
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex text-sm text-brand transition-colors hover:text-brand-hover"
            >
              {contact("link")}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
