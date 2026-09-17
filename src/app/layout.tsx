import "~/styles/globals.css";

import { type Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";

import { JsonLd } from "~/components/seo/JsonLd";
import { env } from "~/env";
import { metadataBaseUrl } from "~/lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");

  return {
    metadataBase: metadataBaseUrl(),
    title: {
      default: t("defaultTitle"),
      template: `%s | ${t("siteName")}`,
    },
    description: t("defaultDescription"),
    icons: [{ rel: "icon", url: "/favicon.ico" }],
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: t("siteName"),
      title: t("defaultTitle"),
      description: t("defaultDescription"),
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  const messages = await getMessages();
  const t = await getTranslations("meta");

  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: t("siteName"),
    url: env.NEXT_PUBLIC_SITE_URL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Andradina",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    areaServed: "BR",
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: t("siteName"),
    url: env.NEXT_PUBLIC_SITE_URL,
    inLanguage: "pt-BR",
  };

  return (
    <html
      lang={locale}
      className={`${cormorant.variable} ${sourceSans.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <NextIntlClientProvider messages={messages}>
          <JsonLd data={[organizationLd, websiteLd]} />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
