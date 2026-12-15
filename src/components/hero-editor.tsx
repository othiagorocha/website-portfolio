"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { cn } from "cn";
import { easeOut } from "@/lib/motion";

const files = ["profile.ts", "meetai.ts"] as const;

type FileName = (typeof files)[number];

function Line({
  n,
  children,
}: {
  n: number;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const className = "grid grid-cols-[1.75rem_1fr] gap-4";
  const content = (
    <>
      <span className="text-right text-muted-foreground/45 select-none">{n}</span>
      <span className="whitespace-pre">{children}</span>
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

function MeetaiFile() {
  return (
    <>
      <Line n={1}>
        <Key>const</Key> meetai = {"{"}
      </Line>
      <Line n={2}>
        {"  "}kind: <Str>&quot;Personal project&quot;</Str>,
      </Line>
      <Line n={3}>
        {"  "}billing: <Str>&quot;Polar sandbox&quot;</Str>,
      </Line>
      <Line n={4}>
        {"  "}limits: {"{"} meetings: <Key>3</Key>, agents: <Key>1</Key> {"}"},
      </Line>
      <Line n={5}>
        {"  "}voice: <Str>&quot;Stream Video + OpenAI Realtime&quot;</Str>,
      </Line>
      <Line n={6}>
        {"  "}summary: <Str>&quot;Inngest + PostgreSQL&quot;</Str>,
      </Line>
      <Line n={7}>{"}"};</Line>
    </>
  );
}

export function HeroEditor() {
  const t = useTranslations("editor");
  const reduce = useReducedMotion();
  const [active, setActive] = useState<FileName>("profile.ts");
  const panel = active === "profile.ts" ? <ProfileFile /> : <MeetaiFile />;

  return (
    <motion.div
      className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_24px_80px_-48px_rgba(0,0,0,0.8)]"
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
        <div role="tablist" aria-label={t("tablist")} className="flex">
          {files.map((file) => {
            const selected = file === active;
            return (
              <button
                key={file}
                type="button"
                role="tab"
                id={`tab-${file}`}
                aria-selected={selected}
                aria-controls={`panel-${file}`}
                className={cn(
                  "relative border-b px-3 py-3 font-mono text-xs transition-colors",
                  selected
                    ? "text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                  selected && reduce && "border-brand",
                  selected && !reduce && "border-transparent",
                )}
                onClick={() => setActive(file)}
              >
                {file}
                {selected && !reduce ? (
                  <motion.span
                    layoutId="editor-tab"
                    className="absolute inset-x-3 -bottom-px h-px bg-brand"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
      <div className="overflow-x-auto px-4 py-5 font-mono text-[13px] leading-6 text-foreground">
        {reduce ? (
          <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`}>
            {panel}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              role="tabpanel"
              id={`panel-${active}`}
              aria-labelledby={`tab-${active}`}
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                hidden: {},
                show: {
                  transition: { staggerChildren: 0.035, delayChildren: 0.02 },
                },
                exit: { opacity: 0, transition: { duration: 0.12 } },
              }}
            >
              {panel}
            </motion.div>
          </AnimatePresence>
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
