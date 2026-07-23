import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Veneza Produções",
    short_name: "Veneza",
    description:
      "Produção cultural erudita em Andradina, SP — música, teatro, música sacra e eventos.",
    start_url: "/",
    display: "standalone",
    background_color: "#07080B",
    theme_color: "#07080B",
    lang: "pt-BR",
  };
}
