"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { easeOut } from "@/lib/motion";

export function Portrait({ alt }: { alt: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="mx-auto aspect-[4/5] w-full max-w-64 overflow-hidden rounded-xl border border-border lg:sticky lg:top-24 lg:mx-0"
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
          src="/thiago-rocha.jpg"
          alt={alt}
          width={900}
          height={1125}
          priority
          className="h-full w-full object-cover object-[center_15%]"
        />
      </motion.div>
    </motion.div>
  );
}
