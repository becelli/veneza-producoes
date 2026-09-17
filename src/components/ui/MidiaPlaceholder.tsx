import { getTranslations } from "next-intl/server";

import { cn } from "~/lib/utils";

type MidiaPlaceholderProps = {
  rotulo?: string;
  className?: string;
  proporcao?: "video" | "quadrado" | "retrato";
};

export async function MidiaPlaceholder({
  rotulo,
  className,
  proporcao = "video",
}: MidiaPlaceholderProps) {
  const t = await getTranslations("comum");
  const texto = rotulo ?? t("placeholderMidia");

  return (
    <div
      className={cn(
        "varredura-luz border-topazio/35 bg-elevado/80 flex items-center justify-center border border-dashed px-4 text-center",
        proporcao === "video" && "aspect-video",
        proporcao === "quadrado" && "aspect-square",
        proporcao === "retrato" && "aspect-[3/4]",
        className,
      )}
      role="img"
      aria-label={texto}
    >
      <span className="text-tinta-suave max-w-[16rem] text-xs leading-relaxed sm:text-sm">
        {texto}
      </span>
    </div>
  );
}
