"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

import { linksNavegacao } from "~/i18n/navegacao";
import { cn } from "~/lib/utils";

type NavegacaoPrincipalProps = {
  className?: string;
  onNavigate?: () => void;
  orientacao?: "horizontal" | "vertical";
};

export function NavegacaoPrincipal({
  className,
  onNavigate,
  orientacao = "horizontal",
}: NavegacaoPrincipalProps) {
  const pathname = usePathname();
  const t = useTranslations("nav");

  return (
    <nav aria-label={t("menuPrincipal")} className={className}>
      <ul
        className={cn(
          "flex gap-1",
          orientacao === "horizontal"
            ? "items-center"
            : "flex-col items-stretch gap-1",
        )}
      >
        {linksNavegacao.map((link) => {
          const ativo =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onNavigate}
                aria-current={ativo ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium transition duration-300",
                  ativo
                    ? "bg-topazio text-fundo"
                    : "text-tinta-suave hover:bg-elevado hover:text-tinta",
                )}
              >
                {t(link.rotuloKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
