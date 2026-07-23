import { z } from "zod";

/** Campo armadilha: qualquer valor é aceito na validação e descartado na API. */
const honeypot = z.string().max(200).optional().or(z.literal(""));

export const schemaContato = z.object({
  tipo: z.literal("contato"),
  nome: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  telefone: z.string().trim().max(40).optional().or(z.literal("")),
  tipoEvento: z.enum([
    "casamento",
    "musica-sacra",
    "evento-cultural",
    "teatro",
    "outro",
  ]),
  cidade: z.string().trim().min(2).max(100),
  dataEstimada: z.string().optional().or(z.literal("")),
  mensagem: z.string().trim().min(10).max(4000),
  consentimento: z.literal(true, {
    errorMap: () => ({ message: "Consentimento obrigatório" }),
  }),
  website: honeypot,
  turnstileToken: z.string().optional(),
});

export const schemaTalentos = z.object({
  tipo: z.literal("talentos"),
  nome: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  telefone: z.string().trim().max(40).optional().or(z.literal("")),
  cidade: z.string().trim().min(2).max(100),
  uf: z.string().trim().length(2),
  areaArtistica: z.enum(["musica", "teatro", "tecnica", "producao", "outra"]),
  experiencia: z.string().trim().min(20).max(4000),
  linksPortfolio: z.string().trim().min(5).max(2000),
  oportunidadeInteresse: z.string().trim().max(200).optional().or(z.literal("")),
  consentimento: z.literal(true, {
    errorMap: () => ({ message: "Consentimento obrigatório" }),
  }),
  website: honeypot,
  turnstileToken: z.string().optional(),
});

export const schemaFormulario = z.discriminatedUnion("tipo", [
  schemaContato,
  schemaTalentos,
]);

export type DadosContato = z.infer<typeof schemaContato>;
export type DadosTalentos = z.infer<typeof schemaTalentos>;
export type DadosFormulario = z.infer<typeof schemaFormulario>;
