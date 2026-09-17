# Checklist de lançamento — Veneza Produções

## Conteúdo do cliente

- [ ] Logotipo, favicon e manual de marca
- [ ] Número real de WhatsApp (substituir `5518999999999`)
- [ ] E-mail público e destinatários de Contato / Talentos
- [ ] Endereço exato em Andradina, SP + URL do mapa
- [ ] Textos finais (Sobre, Serviços, tom de voz)
- [ ] Fotos/vídeos com créditos, direitos e `alt` aprovados
- [ ] Eventos reais na Agenda (ingressos só quando existirem)
- [ ] Itens reais no Portfólio
- [ ] Oportunidades/audições (se houver)
- [ ] Redes sociais oficiais
- [ ] Política de Privacidade validada juridicamente

## Infraestrutura

- [ ] Projeto Sanity + envs (`NEXT_PUBLIC_SANITY_PROJECT_ID`, dataset, token, `SANITY_REVALIDATE_SECRET`)
- [ ] Convidar editor em manage.sanity.io com papel **Editor** (ver [EDITOR.md](EDITOR.md))
- [ ] Webhook Sanity → `/api/revalidar-conteudo` com header `x-sanity-secret`
- [ ] Conta Resend + domínio remetente verificado
- [ ] Cloudflare Turnstile (site key + secret)
- [ ] Projeto Vercel (região `gru1`), domínio e envs Preview/Production
- [ ] Decisão sobre analytics (Vercel Analytics opcional / LGPD)

## Qualidade

- [ ] `bun run check && bun run test && bun run build`
- [ ] Teste de teclado: menu, filtros, formulários
- [ ] Lighthouse mobile: Performance ≥ 90; A11y/BP/SEO ≥ 95
- [ ] Verificar sitemap, robots, metadados e JSON-LD
- [ ] Confirmar que `/gestao` não está indexado
- [ ] Confirmar formulários enviando e-mail em produção
