"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { easeOut } from "@/lib/motion";

type Token = { text: string; tone?: "key" };

const profileLines: Token[][] = [
  [
    { text: "const", tone: "key" },
    { text: " developer = {" },
  ],
  [{ text: '  name: "Thiago Rocha",' }],
  [{ text: '  role: "Full Stack Developer",' }],
  [{ text: '  location: "Brazil",' }],
  [{ text: '  experience: "4 years",' }],
  [{ text: "  stack: {" }],
  [{ text: '    frontend: ["React", "Next.js", "TypeScript"],' }],
  [{ text: '    backend: ["Node.js", "tRPC"],' }],
  [{ text: '    database: ["PostgreSQL", "Drizzle ORM"],' }],
  [{ text: '    ai: ["OpenAI", "Inngest"],' }],
  [{ text: "  }," }],
  [
    { text: "  availableForWork: " },
    { text: "true", tone: "key" },
    { text: "," },
  ],
  [{ text: "};" }],
];

const charsPerSecond = 28;

function lineLength(tokens: Token[]) {
  return tokens.reduce((total, token) => total + token.text.length, 0);
}

const profileLength = profileLines.reduce((total, line) => total + lineLength(line), 0);

function Line({
  n,
  tokens,
  visible,
  caret,
}: {
  n: number;
  tokens: Token[];
  visible: number;
  caret: boolean;
}) {
  const starts = tokens.map((_, index) =>
    tokens.slice(0, index).reduce((total, token) => total + token.text.length, 0),
  );

  return (
    <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3 sm:gap-4">
      <span
        className={`text-right text-muted-foreground/45 select-none ${visible > 0 ? "" : "invisible"}`}
      >
        {n}
      </span>
      <span className="min-w-0 whitespace-pre-wrap">
        {tokens.map((token, index) => {
          const start = starts[index];
          const shown = Math.max(0, Math.min(token.text.length, visible - start));
          const caretHere = caret && visible >= start && visible < start + token.text.length;

          return (
            <span key={index} className={token.tone === "key" ? "text-brand" : undefined}>
              {token.text.slice(0, shown)}
              {caretHere ? <span className="typing-caret" aria-hidden="true" /> : null}
              {shown < token.text.length ? (
                <span className="invisible">{token.text.slice(shown)}</span>
              ) : null}
            </span>
          );
        })}
        {caret && visible >= lineLength(tokens) ? (
          <span className="typing-caret" aria-hidden="true" />
        ) : null}
      </span>
    </div>
  );
}

function ProfileCode({ typed }: { typed: number }) {
  const lengths = profileLines.map(lineLength);
  const starts = lengths.map((_, index) =>
    lengths.slice(0, index).reduce((total, length) => total + length, 0),
  );

  return (
    <>
      {profileLines.map((tokens, index) => {
        const start = starts[index];
        const length = lengths[index];
        return (
          <Line
            key={index}
            n={index + 1}
            tokens={tokens}
            visible={Math.max(0, Math.min(length, typed - start))}
            caret={typed >= start && typed < start + length}
          />
        );
      })}
    </>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return <span className="text-brand">{children}</span>;
}

function Dim({ children }: { children: React.ReactNode }) {
  return <span className="text-muted-foreground">{children}</span>;
}

export function HeroEditor() {
  const t = useTranslations("editor");
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(reduce ? profileLength : 0);

  useEffect(() => {
    if (reduce) return;
    let frame = 0;
    const start = performance.now() + 350;

    const tick = (now: number) => {
      const next =
        now < start ? 0 : Math.min(profileLength, Math.floor(((now - start) / 1000) * charsPerSecond));
      setTyped(next);
      if (next < profileLength) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  return (
    <motion.div
      className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_24px_50px_-12px_rgba(0,0,0,0.65)]"
      initial={reduce ? false : { opacity: 0, x: 36, y: 16 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.85, delay: 0.2, ease: easeOut }}
    >
      <div className="flex items-center gap-2 border-b border-border px-3">
        <div className="flex gap-1.5 py-3 pr-3" aria-hidden="true">
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
        </div>
        <div className="relative px-3 py-3 font-mono text-xs text-foreground">
          profile.ts
          <span className="absolute inset-x-3 -bottom-px h-px bg-brand" />
        </div>
      </div>
      <div className="overflow-x-auto px-4 py-5 font-mono text-[13px] leading-6 text-foreground">
        <p className="sr-only">{profileLines.map((line) => line.map((token) => token.text).join("")).join("\n")}</p>
        <div aria-hidden="true">
          <ProfileCode typed={reduce ? profileLength : typed} />
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[11px] text-muted-foreground">
        <span>TypeScript</span>
        <span className="inline-flex items-center gap-2">
          <span className="pulse-dot size-1.5 rounded-full bg-brand" aria-hidden="true" />
          <Dim>{t("status")}</Dim> <Key>true</Key>
        </span>
      </div>
    </motion.div>
  );
}
