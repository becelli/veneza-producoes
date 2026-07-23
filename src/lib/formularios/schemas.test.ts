import { describe, expect, it } from "vitest";

import { schemaContato, schemaTalentos } from "~/lib/formularios/schemas";

describe("schemaContato", () => {
  it("aceita payload válido", () => {
    const resultado = schemaContato.safeParse({
      tipo: "contato",
      nome: "Maria Silva",
      email: "maria@exemplo.com",
      telefone: "18999999999",
      tipoEvento: "casamento",
      cidade: "Andradina",
      dataEstimada: "2026-12-01",
      mensagem: "Gostaria de um orçamento para cerimônia.",
      consentimento: true,
      website: "",
    });

    expect(resultado.success).toBe(true);
  });

  it("rejeita sem consentimento", () => {
    const resultado = schemaContato.safeParse({
      tipo: "contato",
      nome: "Maria Silva",
      email: "maria@exemplo.com",
      tipoEvento: "casamento",
      cidade: "Andradina",
      mensagem: "Mensagem suficientemente longa.",
      consentimento: false,
    });

    expect(resultado.success).toBe(false);
  });
});

describe("schemaTalentos", () => {
  it("aceita candidatura com links", () => {
    const resultado = schemaTalentos.safeParse({
      tipo: "talentos",
      nome: "João Violinista",
      email: "joao@exemplo.com",
      cidade: "Andradina",
      uf: "SP",
      areaArtistica: "musica",
      experiencia: "Dez anos de experiência em orquestras de câmara.",
      linksPortfolio: "https://exemplo.com/portfolio",
      consentimento: true,
    });

    expect(resultado.success).toBe(true);
  });
});
