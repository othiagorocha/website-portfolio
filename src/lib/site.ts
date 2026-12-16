import type { AppLocale } from "@/i18n/routing";

export const site = {
  name: "Thiago Rocha",
  email: "thiagosrocha98@gmail.com",
  links: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/othiagorocha",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/othiago-rocha/",
    meetai: "https://meetai-sigma-seven.vercel.app/",
    ciaVamu: "https://ciavamu.com.br/",
  },
  resumes: {
    en: "/resume/thiago-rocha-en.pdf",
    "pt-BR": "/resume/thiago-rocha-pt-BR.pdf",
  },
} as const;

export function resumePath(locale: AppLocale) {
  return site.resumes[locale];
}

export function visibleSocials() {
  const items: { id: "github" | "linkedin" | "email"; href: string }[] = [];

  if (site.links.github) {
    items.push({ id: "github", href: site.links.github });
  }

  if (site.links.linkedin) {
    items.push({ id: "linkedin", href: site.links.linkedin });
  }

  items.push({ id: "email", href: `mailto:${site.email}` });

  return items;
}
