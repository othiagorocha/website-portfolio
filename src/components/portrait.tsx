"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { easeOut } from "@/lib/motion";

export function Portrait({
  alt,
  variant = "about",
}: {
  alt: string;
  variant?: "about" | "hero";
}) {
  const reduce = useReducedMotion();
  const frame =
    variant === "hero"
      ? "aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-border"
      : "mx-auto aspect-[4/5] w-full max-w-64 overflow-hidden rounded-xl border border-border lg:sticky lg:top-24 lg:mx-0";

  return (
    <motion.div
      className={frame}
      initial={reduce ? false : { clipPath: "inset(14% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.95, ease: easeOut }}
    >
      <motion.div
        className="h-full"
        initial={reduce ? false : { scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.15, ease: easeOut }}
      >
        <Image
          src="/thiago-transicao.gif"
          alt={alt}
          width={480}
          height={480}
          priority
          unoptimized
          className="h-full w-full object-cover object-center"
        />
      </motion.div>
    </motion.div>
  );
}
