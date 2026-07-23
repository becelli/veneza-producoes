"use client";

import { useReducedMotion } from "motion/react";

export function Atmosfera() {
  const reduzir = useReducedMotion();

  return (
    <>
      <div className="grao-filme" aria-hidden />
      {!reduzir ? (
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="bloom-topazio bloom-topazio-animado absolute -left-24 top-24 h-72 w-72 opacity-40" />
          <div className="bloom-topazio bloom-topazio-animado absolute -right-16 bottom-32 h-80 w-80 opacity-30 [animation-delay:-7s]" />
        </div>
      ) : null}
    </>
  );
}
