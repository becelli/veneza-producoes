import type { ReactNode } from "react";

import { cn } from "~/lib/utils";

type TituloSecaoProps = {
  titulo: string;
  subtitulo?: string;
  alinhamento?: "esquerda" | "centro";
  className?: string;
  acao?: ReactNode;
};

export function TituloSecao({
  titulo,
  subtitulo,
  alinhamento = "esquerda",
  className,
  acao,
}: TituloSecaoProps) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-3",
        alinhamento === "centro" && "items-center text-center",
        className,
      )}
    >
      <div className="max-w-3xl">
        <h2 className="font-serif text-3xl leading-tight text-tinta sm:text-4xl">
          {titulo}
        </h2>
        {subtitulo ? (
          <p className="mt-3 text-base leading-relaxed text-tinta-suave sm:text-lg">
            {subtitulo}
          </p>
        ) : null}
      </div>
      {acao}
    </div>
  );
}
