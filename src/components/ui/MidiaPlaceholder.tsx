"use client";

import { useTranslations } from "next-intl";

import { cn } from "~/lib/utils";

type MidiaPlaceholderProps = {
  rotulo?: string;
  className?: string;
  proporcao?: "video" | "quadrado" | "retrato";
};

export function MidiaPlaceholder({
  rotulo,
  className,
  proporcao = "video",
}: MidiaPlaceholderProps) {
  const t = useTranslations("comum");

  return (
    <div
      className={cn(
        "varredura-luz flex items-center justify-center border border-dashed border-topazio/35 bg-elevado/80 px-4 text-center",
        proporcao === "video" && "aspect-video",
        proporcao === "quadrado" && "aspect-square",
        proporcao === "retrato" && "aspect-[3/4]",
        className,
      )}
      role="img"
      aria-label={rotulo ?? t("placeholderMidia")}
    >
      <span className="max-w-[16rem] text-xs leading-relaxed text-tinta-suave sm:text-sm">
        {rotulo ?? t("placeholderMidia")}
      </span>
    </div>
  );
}
