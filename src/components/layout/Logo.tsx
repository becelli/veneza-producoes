import Link from "next/link";

type LogoProps = {
  /** Mantido por compatibilidade; o site é dark-first. */
  variante?: "claro" | "escuro";
};

export function Logo(_props: LogoProps = {}) {
  return (
    <Link
      href="/"
      className="group inline-flex min-h-11 items-center gap-2 py-1"
      aria-label="Veneza Produções — página inicial"
    >
      <span
        aria-hidden
        className="flex h-9 w-9 items-center justify-center rounded-full border border-topazio/70 bg-elevado font-serif text-sm text-topazio-claro transition duration-300 group-hover:border-topazio group-hover:brilho-topazio"
      >
        V
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-lg tracking-wide text-tinta">
          Veneza
        </span>
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-tinta-suave transition group-hover:text-topazio-claro">
          Produções
        </span>
      </span>
    </Link>
  );
}
