"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { easeOut } from "@/lib/motion";

function Line({
  n,
  children,
}: {
  n: number;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const className = "grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3 sm:gap-4";
  const content = (
    <>
      <span className="text-right text-muted-foreground/45 select-none">{n}</span>
      <span className="min-w-0 whitespace-pre-wrap">{children}</span>
    </>
  );

  if (reduce) {
    return <div className={className}>{content}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 10 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: easeOut },
        },
      }}
    >
      {content}
    </motion.div>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return <span className="text-brand">{children}</span>;
}

function Str({ children }: { children: React.ReactNode }) {
  return <span>{children}</span>;
}

function Dim({ children }: { children: React.ReactNode }) {
  return <span className="text-muted-foreground">{children}</span>;
}

function ProfileFile() {
  return (
    <>
      <Line n={1}>
        <Key>const</Key> developer = {"{"}
      </Line>
      <Line n={2}>
        {"  "}name: <Str>&quot;Thiago Rocha&quot;</Str>,
      </Line>
      <Line n={3}>
        {"  "}role: <Str>&quot;Full Stack Developer&quot;</Str>,
      </Line>
      <Line n={4}>
        {"  "}location: <Str>&quot;Brazil&quot;</Str>,
      </Line>
      <Line n={5}>
        {"  "}experience: <Str>&quot;4 years&quot;</Str>,
      </Line>
      <Line n={6}>
        {"  "}stack: {"{"}
      </Line>
      <Line n={7}>
        {"    "}frontend: [<Str>&quot;React&quot;</Str>,{" "}
        <Str>&quot;Next.js&quot;</Str>, <Str>&quot;TypeScript&quot;</Str>],
      </Line>
      <Line n={8}>
        {"    "}backend: [<Str>&quot;Node.js&quot;</Str>,{" "}
        <Str>&quot;tRPC&quot;</Str>],
      </Line>
      <Line n={9}>
        {"    "}database: [<Str>&quot;PostgreSQL&quot;</Str>,{" "}
        <Str>&quot;Drizzle ORM&quot;</Str>],
      </Line>
      <Line n={10}>
        {"    "}ai: [<Str>&quot;OpenAI&quot;</Str>, <Str>&quot;Inngest&quot;</Str>
        ],
      </Line>
      <Line n={11}>
        {"  "}
        {"}"},
      </Line>
      <Line n={12}>
        {"  "}availableForWork: <Key>true</Key>,
      </Line>
      <Line n={13}>{"}"};</Line>
    </>
  );
}

export function HeroEditor() {
  const t = useTranslations("editor");
  const reduce = useReducedMotion();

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
        {reduce ? (
          <ProfileFile />
        ) : (
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.035, delayChildren: 0.02 },
              },
            }}
          >
            <ProfileFile />
          </motion.div>
        )}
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
