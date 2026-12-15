"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { easeOut } from "@/lib/motion";
import { useTranslations } from "next-intl";
import { cn } from "cn";

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations("nav");
  const reduce = useReducedMotion();
  const mounted = useIsClient();
  const dark = !mounted || resolvedTheme !== "light";
  const icon = dark ? <Sun className="size-4" /> : <Moon className="size-4" />;

  return (
    <button
      type="button"
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        className,
      )}
      aria-label={dark ? t("themeLight") : t("themeDark")}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {mounted ? (
        reduce ? (
          icon
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={dark ? "sun" : "moon"}
              className="inline-flex"
              initial={{ opacity: 0, rotate: -50, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 50, scale: 0.7 }}
              transition={{ duration: 0.28, ease: easeOut }}
            >
              {icon}
            </motion.span>
          </AnimatePresence>
        )
      ) : (
        <span className="size-4" />
      )}
    </button>
  );
}
