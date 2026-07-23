import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "~/lib/utils";

const variantes = {
  primario:
    "bg-topazio text-fundo hover:bg-topazio-claro focus-visible:outline-topazio-claro brilho-topazio",
  secundario:
    "border border-linha bg-transparent text-tinta hover:border-topazio/60 hover:text-topazio-claro hover:brilho-topazio",
  topazio:
    "bg-topazio text-fundo hover:bg-topazio-claro focus-visible:outline-tinta brilho-topazio",
  fantasma:
    "bg-transparent text-tinta-suave underline-offset-4 hover:text-topazio-claro hover:underline",
} as const;

type Variante = keyof typeof variantes;

type BaseProps = {
  children: ReactNode;
  className?: string;
  variante?: Variante;
};

type BotaoLinkProps = BaseProps & {
  href: string;
  external?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

type BotaoButtonProps = BaseProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

export function Botao(props: BotaoLinkProps | BotaoButtonProps) {
  const { children, className, variante = "primario", ...rest } = props;

  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition duration-300 will-change-transform",
    "hover:scale-[1.02] active:scale-[0.99]",
    "motion-reduce:hover:scale-100 motion-reduce:active:scale-100",
    variantes[variante],
    className,
  );

  if ("href" in props && props.href) {
    const { href, external, ...linkRest } = rest as Omit<
      BotaoLinkProps,
      "children" | "className" | "variante"
    >;

    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<
    BotaoButtonProps,
    "children" | "className" | "variante"
  >;

  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
