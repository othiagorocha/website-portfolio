import { getTranslations } from "next-intl/server";
import { Portrait } from "@/components/portrait";
import { Reveal } from "@/components/reveal";
import { Container, Eyebrow } from "@/components/section";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/metadata";
import { resolveLocale } from "@/lib/locale";
import { resumePath } from "@/lib/site";

type Skill = { label: string; value: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, "about", "/about");
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("about");
  const hero = await getTranslations("hero");
  const paragraphs = t.raw("paragraphs") as string[];
  const skills = t.raw("skills") as Skill[];

  return (
    <Container className="py-20 md:py-28">
      <div className="grid items-start gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <Portrait alt={t("portraitAlt")} />
        <div>
          <Reveal>
            <Eyebrow>{t("label")}</Eyebrow>
            <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-medium tracking-tight text-balance text-brand sm:text-5xl">
              {t("title")}
              <span className="mt-2 block text-3xl font-medium sm:text-4xl">{t("role")}</span>
            </h1>
            <p className="mt-3 text-xl text-muted-foreground">{t("subtitle")}</p>
          </Reveal>
          <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground">
            {paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.05}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Reveal>
      <section className="mt-16 border-t border-border pt-10">
        <h2 className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          {t("skillsLabel")}
        </h2>
        <dl className="mt-6 max-w-3xl divide-y divide-border">
          {skills.map((skill) => (
            <div
              key={skill.label}
              className="grid gap-2 py-4 sm:grid-cols-[12rem_1fr] sm:gap-8"
            >
              <dt className="font-mono text-xs text-muted-foreground">{skill.label}</dt>
              <dd className="text-sm">{skill.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12 border-t border-border pt-10">
        <h2 className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          {t("educationLabel")}
        </h2>
        <div className="mt-6 grid gap-2 sm:grid-cols-[12rem_1fr]">
          <p className="font-mono text-xs text-muted-foreground">{t("educationPeriod")}</p>
          <div>
            <p className="font-medium">{t("educationTitle")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("educationPlace")}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {t("educationDetail")}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12 border-t border-border pt-10">
        <h2 className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          {t("languagesLabel")}
        </h2>
        <p className="mt-4 text-sm">{t("languages")}</p>
      </section>

      <div className="mt-12">
        <Button asChild variant="outline" className="h-10 px-4">
          <a href={resumePath(locale)} download>
            {hero("downloadResume")}
          </a>
        </Button>
      </div>
      </Reveal>
    </Container>
  );
}
