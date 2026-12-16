import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { HeroCopy } from "@/components/hero-copy";
import { HeroEditor } from "@/components/hero-editor";
import { Portrait } from "@/components/portrait";
import { Reveal } from "@/components/reveal";
import { TechIcons } from "@/components/tech-icons";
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

type ProjectItem = {
  slug: "cia-vamu" | "meetai";
  kicker: string;
  name: string;
  stack: string;
  title: string;
  body: string;
  visit: string;
};

const projectHrefs = {
  "cia-vamu": site.links.ciaVamu,
  meetai: site.links.meetai,
} as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const hero = await getTranslations("hero");
  const social = await getTranslations("social");
  const work = await getTranslations("work");
  const projects = await getTranslations("projects");
  const experience = await getTranslations("experience");
  const about = await getTranslations("aboutPreview");
  const aboutPage = await getTranslations("about");
  const contact = await getTranslations("contactCta");
  const roles = experience.raw("roles") as Role[];

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative pt-10 pb-20 lg:pt-[4.5rem] lg:pb-28">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.8fr)] lg:gap-16">
            <HeroCopy
              available={hero("available")}
              title={hero("title")}
              role={hero("role")}
              description={hero("description")}
              meta={[hero("based"), hero("timezone"), hero("years")]}
            >
              <div>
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
                        {...(item.href.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {social(item.id)}
                      </a>
                    </li>
                  ))}
                </ul>
                <TechIcons label={hero("technologies")} />
              </div>
            </HeroCopy>
            <div className="mx-auto w-full max-w-md lg:mr-0 lg:ml-auto">
              <Portrait alt={aboutPage("portraitAlt")} variant="hero" />
              <div className="relative z-10 mx-auto -mt-[34%] w-[82%]">
                <HeroEditor />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="grid gap-8 py-24 md:grid-cols-[12rem_1fr] md:py-28">
          <Reveal>
            <Eyebrow>{work("label")}</Eyebrow>
          </Reveal>
          <div>
            {(projects.raw("items") as ProjectItem[]).map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.08}>
                <article className={index === 0 ? undefined : "mt-14 border-t border-border pt-14"}>
                  <p className="font-mono text-xs text-muted-foreground">
                    {item.kicker} · {item.name} · {item.stack}
                  </p>
                  <h2 className="mt-4 max-w-2xl text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
                    {item.title}
                  </h2>
                  <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                  <div className="mt-8 flex flex-wrap items-start gap-x-8 gap-y-4">
                    <Link
                      href={`/projects/${item.slug}`}
                      className="text-sm text-brand transition-colors hover:text-brand-hover"
                    >
                      {work("link")}
                    </Link>
                    <a
                      href={projectHrefs[item.slug]}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-col gap-1 text-sm text-brand transition-colors hover:text-brand-hover"
                    >
                      {item.visit}
                      <span className="font-mono text-xs text-muted-foreground">
                        {new URL(projectHrefs[item.slug]).host}
                      </span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="experience" className="scroll-mt-20 border-t border-border">
        <Container className="py-24 md:py-28">
          <Reveal className="grid gap-8 md:grid-cols-[12rem_1fr]">
            <Eyebrow>{experience("label")}</Eyebrow>
            <h2 className="max-w-2xl text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
              {experience("title")}
            </h2>
          </Reveal>
          <div className="mt-12">
            {roles.map((role, index) => (
              <Reveal key={role.company} delay={index * 0.08}>
              <article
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
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="grid gap-8 py-24 md:grid-cols-[12rem_1fr] md:py-28">
          <Reveal>
            <Eyebrow>{about("label")}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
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
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="grid gap-8 py-24 md:grid-cols-[12rem_1fr] md:py-28">
          <Reveal>
            <Eyebrow>{contact("label")}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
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
          </Reveal>
        </Container>
      </section>
    </>
  );
}
