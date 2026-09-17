# Veneza Produções

Site de marketing da **Veneza Produções** — produção cultural erudita em Andradina, SP.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- next-intl (pt-BR)
- Sanity CMS (Agenda, Portfólio, oportunidades, configurações)
- Resend + Cloudflare Turnstile (formulários)
- Vitest (testes unitários)
- Deploy recomendado: Vercel

## Desenvolvimento

```bash
cp .env.example .env
bun install
bun run dev
```

Sem `NEXT_PUBLIC_SANITY_PROJECT_ID`, o site usa conteúdo local de fallback.

## Scripts

- `bun run dev` — servidor de desenvolvimento
- `bun run build` / `bun run start` — produção
- `bun run typecheck` / `bun run lint` / `bun run check`
- `bun run test` — testes unitários
- `bun run format:write` — Prettier

## Rotas

- `/` — Home
- `/sobre`
- `/servicos` (+ casamentos, musica-sacra, eventos-culturais, teatro)
- `/portfolio`
- `/agenda`
- `/trabalhe-conosco`
- `/contato`
- `/politica-de-privacidade`
- `/gestao` — Sanity Studio (não indexado)

## CMS (Sanity)

Editores não técnicos publicam Agenda, Portfólio, oportunidades e dados de contato em `/gestao`. Guia para o editor: [docs/EDITOR.md](docs/EDITOR.md).

1. Crie um projeto (plano gratuito) em [sanity.io](https://www.sanity.io)
2. Em `.env` e na Vercel (Preview + Production), preencha:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET` (`production`)
   - `SANITY_API_TOKEN` — token **Viewer** (leitura), se o dataset não for público
   - `SANITY_REVALIDATE_SECRET` — string aleatória compartilhada com o webhook
3. Em [manage.sanity.io](https://www.sanity.io/manage) → projeto → **Members**: convide a pessoa responsável pelo conteúdo com o papel **Editor** (não Administrator)
4. Acesse `/gestao` e publique Configurações, Agenda, Portfólio e oportunidades
5. Webhook de publicação (API → Webhooks no painel Sanity):
   - URL: `https://<domínio>/api/revalidar-conteudo`
   - Trigger: create / update / delete (documentos publicados)
   - Header: `x-sanity-secret` = valor de `SANITY_REVALIDATE_SECRET`

## Formulários

Configure:

- `RESEND_API_KEY`
- `EMAIL_REMETENTE` (domínio verificado no Resend)
- `EMAIL_DESTINO_CONTATO`
- `EMAIL_DESTINO_TALENTOS`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` (opcional em dev)

Sem Resend em desenvolvimento, o envio é **simulado** no log do servidor.

## Placeholders antes do lançamento

- Número real de WhatsApp (`NEXT_PUBLIC_WHATSAPP_NUMBER` / Sanity)
- Fotos, vídeos, logotipo e textos finais
- Endereço exato e mapa
- Credenciais Sanity, Resend, Turnstile e domínio Vercel
- Revisão jurídica da Política de Privacidade

## Checklist de qualidade

- [ ] `bun run check && bun run test && bun run build`
- [ ] Navegação e formulários por teclado
- [ ] Lighthouse mobile nas rotas críticas
- [ ] Substituir WhatsApp placeholder
- [ ] Publicar conteúdo real no Sanity
- [ ] Configurar domínio e e-mail de produção
