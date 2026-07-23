"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import { NavegacaoPrincipal } from "~/components/layout/NavegacaoPrincipal";
import { Botao } from "~/components/ui/Botao";

export function MenuMovel() {
  const [aberto, setAberto] = useState(false);
  const t = useTranslations("nav");
  const painelId = useId();
  const botaoRef = useRef<HTMLButtonElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion();

  useEffect(() => {
    if (!aberto) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const primeiroLink = painelRef.current?.querySelector("a");
    primeiroLink?.focus();

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [aberto]);

  return (
    <div className="lg:hidden">
      <button
        ref={botaoRef}
        type="button"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-linha bg-elevado px-3 text-sm font-semibold text-tinta transition hover:border-topazio/50"
        aria-expanded={aberto}
        aria-controls={painelId}
        onClick={() => setAberto((valor) => !valor)}
      >
        {aberto ? t("fecharMenu") : t("abrirMenu")}
      </button>

      <AnimatePresence>
        {aberto ? (
          <motion.div
            id={painelId}
            ref={painelRef}
            initial={reduzir ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduzir ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduzir ? 0 : 0.22, ease: "easeOut" }}
            className="absolute inset-x-0 top-full z-40 border-b border-linha bg-superficie/95 shadow-suave backdrop-blur-xl"
          >
            <div className="flex flex-col gap-4 px-4 py-4">
              <NavegacaoPrincipal
                orientacao="vertical"
                onNavigate={() => setAberto(false)}
              />
              <Botao href="/contato" onClick={() => setAberto(false)}>
                Contato
              </Botao>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
