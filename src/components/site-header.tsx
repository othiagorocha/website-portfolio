"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { resumePath } from "@/lib/site";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/#experience", key: "experience" },
  { href: "/projects", key: "projects" },
  { href: "/contact", key: "contact" },
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  function active(href: string) {
    if (href === "/#experience") {
      return pathname === "/" && hash === "#experience";
    }
    if (href === "/") {
      return pathname === "/" && hash !== "#experience";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const resume = (
    <Button asChild variant="outline" className="h-8 px-3">
      <a href={resumePath(locale)} download>
        {t("resume")}
      </a>
    </Button>
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-500",
        scrolled
          ? "border-border bg-background"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-6">
        <Link
          href="/"
          aria-label={t("monogram")}
          className="inline-flex size-8 items-center justify-center rounded-md border border-border font-mono text-xs tracking-wide text-foreground transition-transform duration-300 hover:-translate-y-px"
        >
          TR
        </Link>
        <nav className="hidden items-center gap-5 md:flex" aria-label={t("mainNav")}>
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={cn(
                "relative text-sm transition-colors",
                active(link.href)
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
              aria-current={active(link.href) ? "page" : undefined}
            >
              {t(link.key)}
              {active(link.href) && !reduce ? (
                <motion.span
                  layoutId="nav-current"
                  className="absolute inset-x-0 -bottom-1 h-px bg-foreground"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              ) : null}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <LocaleSwitcher className="px-2" />
          <ThemeToggle />
          <div className="hidden sm:block">{resume}</div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label={t("openMenu")}
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" closeLabel={t("closeMenu")}>
              <SheetHeader>
                <SheetTitle>{t("menuTitle")}</SheetTitle>
              </SheetHeader>
              <motion.nav
                className="flex flex-col gap-1 px-4"
                aria-label={t("mobileNav")}
                initial={reduce ? false : "hidden"}
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } },
                }}
              >
                {links.map((link) => (
                  <motion.div
                    key={link.key}
                    variants={
                      reduce
                        ? undefined
                        : {
                            hidden: { opacity: 0, x: 16 },
                            show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
                          }
                    }
                  >
                    <SheetClose asChild>
                      <Link
                        href={link.href}
                        className="block rounded-md px-2 py-2 text-base text-foreground"
                      >
                        {t(link.key)}
                      </Link>
                    </SheetClose>
                  </motion.div>
                ))}
              </motion.nav>
              <div className="px-4 sm:hidden">
                <SheetClose asChild>{resume}</SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
