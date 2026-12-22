# Ícone da aba e imagem de compartilhamento social

**Data:** 2026-12-22

## Resumo

Foram gerados os ícones da aplicação e a imagem otimizada de compartilhamento (Open Graph e Twitter) a partir do monograma oficial `"Aimée & Jair"`, e configurados os metadados correspondentes no layout raiz:

- `public/icon.png` (`512×512`, PNG RGBA) e `public/favicon.ico` (multi-resolução `16×16`, `32×32` e `48×48` com alpha preservado) para a aba do navegador, mantendo o círculo com cantos transparentes.
- `public/apple-icon.png` (`180×180`, PNG) com fundo sólido `#FCF8EE` para evitar cantos pretos ao adicionar o site à tela inicial do iOS.
- `public/og-image.jpg` (`1200×630`, JPEG otimizado abaixo de 300 KB) com fundo contínuo `#FCF8EE` e o monograma centralizado para compatibilidade com previews no WhatsApp, Instagram e outras redes.
- Configuração de `metadataBase` (`NEXT_PUBLIC_SITE_URL` com fallback para `https://jairmeme.com.br`), `icons`, `openGraph` e `twitter` em `app/layout.tsx`, mantendo os títulos e descrições próprios de cada rota sem sobrescrevê-los com `openGraph.title`/`description` fixos.

## Arquivos alterados

- `public/favicon.ico` — favicon multi-resolução com cantos transparentes.
- `public/icon.png` — ícone PNG `512×512` com cantos transparentes.
- `public/apple-icon.png` — ícone `180×180` para iOS com fundo sólido `#FCF8EE`.
- `public/og-image.jpg` — imagem Open Graph `1200×630` otimizada para compartilhamento.
- `app/layout.tsx` — definição de `metadataBase`, `icons`, `openGraph` e `twitter` no objeto `metadata`.
- `docs/2026-12-22-icone-aba-e-imagem-compartilhamento.md` — registra esta mudança.

## Motivo

Exibir a identidade visual oficial do casal (`Aimée & Jair`) na aba do navegador, na tela inicial de dispositivos iOS e nos cards de preview ao compartilhar links do site via WhatsApp, Instagram e demais plataformas sociais.
