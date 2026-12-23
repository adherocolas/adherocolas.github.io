# Site Adhero Colas

Landing page de uma página, com a estrutura do site de referência (formulanimalcampinas.com) adaptada para a cola Adhero Vinyl Fix.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Página e textos |
| `styles.css` | Visual: cores, fontes e layout (desktop e celular) |
| `script.js` | Botões de WhatsApp, efeitos ao rolar a página e ano do rodapé |
| `assets/logo-adhero*.svg` | Logo Adhero vetorial, extraída do PDF do rótulo (versão escura e branca) |
| `assets/logo-vinylfix*.svg` | Logo Adhero Vinyl Fix vetorial (versão escura e branca) |
| `assets/favicon.svg` | Ícone da aba do navegador (o "A" da marca) |
| `assets/balde-vinyl-fix.jpg` | Foto do balde de 20 kg |
| `assets/desempenadeira-a4.jpg` | Desempenadeira A4, recortada da arte do rótulo |

## Antes de publicar

1. **WhatsApp:** já configurado com o número do Vagner, (21) 98053-2299, em `script.js` (`const WHATSAPP`). Para trocar, edite essa linha e os links `https://wa.me/5521980532299` do `index.html`.
2. **Hospedagem:** o site é estático. Basta enviar a pasta `site/` inteira para Netlify, Vercel, GitHub Pages ou Hostinger.
3. **Domínio:** o site já está preparado para https://adherocolas.com.br (endereço canônico, prévia de compartilhamento, `robots.txt` e `sitemap.xml`).

## Cores da marca

- Azul Adhero `#00AEEF`, tirado direto do arquivo do rótulo
- Azul para texto sobre fundo claro `#0077B6`, usado onde o azul da marca não teria contraste suficiente para leitura
- Preto `#0B0F14`
- Fonte: Barlow (Google Fonts), em itálico extra-negrito nos títulos, no estilo do rótulo

## Publicação (GitHub Pages + Cloudflare)

- Repositório: `adherocolas/adherocolas.github.io` (público), branch `main`, pasta raiz.
- O arquivo `CNAME` diz ao GitHub Pages que o domínio é `adherocolas.com.br`. `.nojekyll` faz o GitHub servir os arquivos como estão.
- DNS na Cloudflare (proxy **desligado**, nuvem cinza, até o HTTPS do GitHub ficar ativo):
  - `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - `CNAME` `www` → `adherocolas.github.io`
- Para atualizar o site: edite os arquivos, faça commit e `git push`. O GitHub publica em cerca de 1 minuto.

## Pixel da Meta e Google Ads

- IDs ficam no topo de `rastreamento.js`: `META_PIXEL_ID`, `GOOGLE_ADS_ID` (AW-…) e `GOOGLE_ADS_LABEL_WHATSAPP`.
- Com o ID vazio, nada é carregado.
- Eventos: clique que abre o WhatsApp → Meta `Contact` + conversão do Google Ads; clique no e-mail → Meta `Contact`; clique no Instagram → Meta `CliqueInstagram`.
