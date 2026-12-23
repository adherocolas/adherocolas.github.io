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
