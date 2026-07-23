/**
 * Configurações estáticas de fallback quando o Sanity não está configurado.
 * PLACEHOLDERS — substituir com dados reais do cliente antes do lançamento.
 */
export const siteFallback = {
  nome: "Veneza Produções",
  nomeLegal: "Veneza Produções",
  email: "contato@venezaproducoes.com.br",
  whatsapp: "5518999999999",
  whatsappEhPlaceholder: true,
  endereco: {
    linha: "Andradina, SP — Brasil",
    cidade: "Andradina",
    uf: "SP",
    urlMapa:
      "https://www.google.com/maps/search/?api=1&query=Andradina+SP+Brasil",
  },
  redesSociais: [] as { rotulo: string; url: string }[],
};

export const WHATSAPP_PLACEHOLDER = "5518999999999";
