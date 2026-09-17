"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type HeroCenaProps = {
  eyebrow?: ReactNode;
  titulo: ReactNode;
  subtitulo?: ReactNode;
  acoes?: ReactNode;
  midia?: ReactNode;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroCena({
  eyebrow,
  titulo,
  subtitulo,
  acoes,
  midia,
}: HeroCenaProps) {
  const reduzir = useReducedMotion();

  const item = (delay: number) =>
    reduzir
      ? undefined
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
      <div>
        {eyebrow ? (
          <motion.div data-reveal {...item(0)}>
            {eyebrow}
          </motion.div>
        ) : null}
        <motion.div data-reveal {...item(0.08)}>
          {titulo}
        </motion.div>
        {subtitulo ? (
          <motion.div data-reveal {...item(0.16)}>
            {subtitulo}
          </motion.div>
        ) : null}
        {acoes ? (
          <motion.div data-reveal {...item(0.24)}>
            {acoes}
          </motion.div>
        ) : null}
      </div>
      {midia ? (
        <motion.div
          data-reveal
          {...(reduzir
            ? undefined
            : {
                initial: { opacity: 0, scale: 0.97, y: 18 },
                animate: { opacity: 1, scale: 1, y: 0 },
                transition: { duration: 0.85, delay: 0.2, ease },
              })}
        >
          {midia}
        </motion.div>
      ) : null}
    </div>
  );
}
