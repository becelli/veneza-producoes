"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
}: RevealProps) {
  const reduzir = useReducedMotion();

  return (
    <motion.div
      data-reveal
      className={className}
      initial={reduzir ? false : { opacity: 0, y }}
      whileInView={reduzir ? undefined : { opacity: 1, y: 0 }}
      animate={reduzir ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once, margin: "-10% 0px -8% 0px", amount: 0.2 }}
      transition={{
        duration: reduzir ? 0 : 0.65,
        delay: reduzir ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

type RevealStaggerProps = {
  children: ReactNode;
  className?: string;
  delayFilhos?: number;
};

export function RevealStagger({
  children,
  className,
  delayFilhos = 0.08,
}: RevealStaggerProps) {
  const reduzir = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduzir ? false : "oculto"}
      whileInView={reduzir ? undefined : "visivel"}
      animate={reduzir ? "visivel" : undefined}
      viewport={{ once: true, margin: "-8% 0px", amount: 0.15 }}
      variants={{
        oculto: {},
        visivel: {
          transition: {
            staggerChildren: reduzir ? 0 : delayFilhos,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduzir = useReducedMotion();

  return (
    <motion.div
      data-reveal
      className={className}
      variants={{
        oculto: reduzir ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
        visivel: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduzir ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
