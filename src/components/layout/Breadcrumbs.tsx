import Link from "next/link";

import { JsonLd } from "~/components/seo/JsonLd";
import { env } from "~/env";

export type Crumb = {
  rotulo: string;
  href?: string;
};

type BreadcrumbsProps = {
  itens: Crumb[];
};

export function Breadcrumbs({ itens }: BreadcrumbsProps) {
  const base = env.NEXT_PUBLIC_SITE_URL;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itens.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.rotulo,
      ...(item.href
        ? {
            item: item.href.startsWith("http")
              ? item.href
              : `${base}${item.href}`,
          }
        : {}),
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav aria-label="Trilha de navegação" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-tinta-suave">
          {itens.map((item, index) => {
            const ultimo = index === itens.length - 1;
            return (
              <li
                key={`${item.rotulo}-${index}`}
                className="inline-flex items-center gap-2"
              >
                {index > 0 ? <span aria-hidden>/</span> : null}
                {item.href && !ultimo ? (
                  <Link
                    href={item.href}
                    className="transition hover:text-topazio-claro"
                  >
                    {item.rotulo}
                  </Link>
                ) : (
                  <span
                    aria-current={ultimo ? "page" : undefined}
                    className={ultimo ? "text-tinta" : undefined}
                  >
                    {item.rotulo}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
