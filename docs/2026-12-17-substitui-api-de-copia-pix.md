# Substitui API de cópia PIX

**Data:** 2026-12-17

## Resumo

Removido o fallback baseado em `document.execCommand("copy")`, substituindo-o
pela Clipboard API moderna. Quando a cópia falha, a interface informa que a
chave pode ser selecionada e copiada manualmente.

Na mesma mudança, a chave copiada (`PIX_KEY` em `components/PixCopyBlock.tsx`)
foi atualizada para o novo e-mail — ver
`docs/2026-12-17-atualiza-chave-pix-e-qrcode.md`. O feedback de sucesso/erro
visual passou a ser a notificação liquid glass, documentada em
`docs/2026-12-17-notificacao-liquid-glass-copia-pix.md`.

## Arquivos alterados

- `components/PixCopyBlock.tsx` — usa `navigator.clipboard.writeText` e exibe
  um aviso visível e acessível em caso de falha.
- `docs/2026-12-17-substitui-api-de-copia-pix.md` — registra esta mudança.
- `docs/2026-12-17-atualiza-chave-pix-e-qrcode.md` — registra a troca da
  chave/QR Code incluída nesta mudança.

## Motivo

Eliminar o uso da API obsoleta sinalizada pelo SonarQube e deixar explícita
para os usuários a falha ao copiar a chave PIX.
