# Notificação liquid glass ao copiar chave PIX

**Data:** 2026-12-17

## Resumo

Adicionada uma notificação flutuante em estilo Apple Liquid Glass ao copiar a
chave PIX, seguindo o visual do menu mobile (`liquid-glass-surface`,
`liquid-glass-refraction` e filtro SVG de refração). A notificação aparece
centralizada acima da navegação inferior no mobile e no rodapé no desktop,
com animação de entrada/saída e respeito a `prefers-reduced-motion`. Também
exibe uma variação de erro quando a cópia falha.

O filtro de refração agora gera IDs únicos por instância, permitindo que o menu
mobile e a notificação coexistam sem IDs duplicados.

Na mesma mudança, a chave copiada (`PIX_KEY` em `components/PixCopyBlock.tsx`)
foi atualizada para o novo e-mail e o QR Code padrão passou a usar o payload
correspondente — ver `docs/2026-12-17-atualiza-chave-pix-e-qrcode.md`.

## Arquivos alterados

- `components/PixCopyBlock.tsx` — adiciona o toast em portal com estado de
  sucesso/erro, ícones, animação, limpeza de timers e remoção do texto de
  sucesso inline do variant dark (o feedback visual passa a ser a notificação).
- `components/LiquidGlassFilter.tsx` — gradient interno do mapa de refração
  passa a usar ID derivado do `id` do filtro.
- `docs/2026-12-17-notificacao-liquid-glass-copia-pix.md` — registra esta mudança.
- `docs/2026-12-17-atualiza-chave-pix-e-qrcode.md` — registra a troca da
  chave/QR Code incluída nesta mudança.

## Motivo

Dar feedback visual claro e consistente com a linguagem liquid glass do menu
mobile ao copiar a chave PIX, mantendo a mensagem acessível para leitores de
tela via região `aria-live`.
