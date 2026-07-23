import { JsonLd } from "~/components/seo/JsonLd";
import { env } from "~/env";
import type { EventoAgenda } from "~/types/conteudo";

type JsonLdEventosProps = {
  eventos: EventoAgenda[];
};

export function JsonLdEventos({ eventos }: JsonLdEventosProps) {
  if (eventos.length === 0) return null;

  const jsonLd = eventos.map((evento) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: evento.titulo,
    startDate: evento.inicio,
    eventStatus:
      evento.status === "cancelado"
        ? "https://schema.org/EventCancelled"
        : evento.status === "adiado"
          ? "https://schema.org/EventPostponed"
          : "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: evento.local.nome,
      address: {
        "@type": "PostalAddress",
        addressLocality: evento.local.cidade,
        addressRegion: evento.local.uf,
        addressCountry: "BR",
      },
    },
    description: evento.resumo,
    url: `${env.NEXT_PUBLIC_SITE_URL}/agenda`,
    ...(evento.urlIngressos
      ? {
          offers: {
            "@type": "Offer",
            url: evento.urlIngressos,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  }));

  return <JsonLd data={jsonLd} />;
}
