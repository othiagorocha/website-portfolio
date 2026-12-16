"use client";

import { useLayoutEffect } from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { usePathname } from "next/navigation";

function ThemeLocaleSync() {
  const pathname = usePathname();
  const { setTheme } = useTheme();

  useLayoutEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored !== "light" && stored !== "dark") return;

    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(stored);
    root.style.colorScheme = stored;
    setTheme(stored);
  }, [pathname, setTheme]);

  return null;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <ThemeLocaleSync />
      {children}
    </NextThemesProvider>
  );
}
