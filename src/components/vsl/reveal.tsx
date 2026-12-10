"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// Khớp --ease-out-weighted trong globals.css.
const EASE_OUT_WEIGHTED = [0.16, 1, 0.3, 1] as const;

/** Hiện dần khi cuộn tới (Framer Motion). Tắt chuyển động nếu người dùng chọn giảm chuyển động. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE_OUT_WEIGHTED, delay }}
    >
      {children}
    </motion.div>
  );
}
