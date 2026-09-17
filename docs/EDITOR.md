# Guia do editor — Veneza Produções

Este é o painel de conteúdo do site. Você **não precisa** usar código, Git nem enviar arquivos para um desenvolvedor: entre em `/gestao`, preencha os campos, envie as fotos e clique em **Publish** (Publicar).

## Acesso

1. Abra `https://<domínio-do-site>/gestao` (em desenvolvimento: `http://localhost:3000/gestao`).
2. Entre com o e-mail que recebeu o convite (Google ou e-mail/senha).
3. No menu à esquerda: **Configurações**, **Agenda**, **Portfólio** e **Oportunidades**.

Rascunhos **não** aparecem no site. O visitante só vê o que está marcado como publicado **e** já foi publicado (botão **Publish**).

## O que você pode alterar

| Área | O que entra no site |
| --- | --- |
| Configurações | Nome, e-mail, WhatsApp, endereço e redes sociais |
| Agenda | Eventos, datas, local, resumo, cartaz e link de ingressos |
| Portfólio | Títulos, textos curtos, fotos e vídeos das produções |
| Oportunidades | Audições e vagas em Trabalhe Conosco |

Textos da home, Sobre e Serviços, e as fotos grandes dessas páginas, **não** são editados aqui. Peça ao desenvolvedor se precisar mudá-los.

## Passo a passo

1. Escolha a área no menu (ex.: **Portfólio**).
2. Clique em **Create** (Criar) ou abra um item existente.
3. Preencha título e resumo.
4. Em **Slug**, clique em **Generate** (Gerar) a partir do título.
5. Envie a imagem (arrastar o arquivo ou **Upload**). Preencha o **texto alternativo** descrevendo o que aparece na foto.
6. Marque **Publicado** / **Publicada**.
7. Clique em **Publish** no canto inferior direito.

Para um vídeo do YouTube ou Vimeo no portfólio: tipo **Vídeo**, cole a URL, e se possível envie uma imagem de capa.

## WhatsApp e endereço

Em **Configurações**, o WhatsApp deve ter **somente dígitos**, com DDI. Exemplo: `5518991234567` para +55 18 99123-4567. Sem espaços, parênteses ou hífens.

Preencha também o endereço (ao menos a linha, ex.: Andradina, SP — Brasil). Há um único documento de Configurações: não é possível duplicar nem apagar.

## Se a alteração não aparecer no site

- Confirme **Publicado** e o botão **Publish** (não deixe só como rascunho).
- Eventos passados não entram na agenda pública.
- Oportunidades com status **Encerrada** não aparecem.
- Aguarde alguns segundos e recarregue a página do site. Se ainda falhar, avise quem cuida do site (o webhook de atualização pode não estar configurado).
