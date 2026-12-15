"use client";

import { motion, useReducedMotion } from "motion/react";
import { easeOut } from "@/lib/motion";

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export function HeroCopy({
  available,
  title,
  role,
  description,
  meta,
  children,
}: {
  available: string;
  title: string;
  role: string;
  description: string;
  meta: string[];
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const words = title.split(" ");

  const availableLine = (
    <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
      <span className="pulse-dot size-1.5 rounded-full bg-brand" aria-hidden="true" />
      {available}
    </p>
  );

  const roleLine = <p className="mt-4 text-xl text-foreground sm:text-2xl">{role}</p>;

  const descriptionLine = (
    <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
      {description}
    </p>
  );

  const metaLine = (
    <ul className="mt-8 flex flex-col gap-2 font-mono text-xs text-muted-foreground sm:flex-row sm:gap-6">
      {meta.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );

  if (reduce) {
    return (
      <div>
        {availableLine}
        <h1 className="mt-6 max-w-xl text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
          {title}
        </h1>
        {roleLine}
        {descriptionLine}
        {metaLine}
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
      }}
    >
      <motion.div variants={rise}>{availableLine}</motion.div>
      <h1
        className="mt-6 max-w-xl text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl"
        aria-label={title}
      >
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden pb-[0.14em] align-bottom"
            aria-hidden="true"
          >
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.8,
                delay: 0.16 + index * 0.045,
                ease: easeOut,
              }}
            >
              {word}
              {index < words.length - 1 ? "\u00A0" : null}
            </motion.span>
          </span>
        ))}
      </h1>
      <motion.div variants={rise}>{roleLine}</motion.div>
      <motion.div variants={rise}>{descriptionLine}</motion.div>
      <motion.div variants={rise}>{metaLine}</motion.div>
      <motion.div variants={rise}>{children}</motion.div>
    </motion.div>
  );
}
