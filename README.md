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

1. Crie um projeto em [sanity.io](https://www.sanity.io)
2. Preencha `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`
3. Opcional: `SANITY_API_TOKEN`, `SANITY_REVALIDATE_SECRET`
4. Acesse `/gestao` e publique Agenda/Portfólio/oportunidades/configurações
5. Configure webhook de publicação apontando para `/api/revalidar-conteudo` com header `x-sanity-secret`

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
