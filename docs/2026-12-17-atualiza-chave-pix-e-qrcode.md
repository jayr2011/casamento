# Atualiza chave PIX e QR Code

**Data:** 2026-12-17

## Resumo

A chave PIX nominal (e-mail) usada no bloco de cópia foi atualizada de
`casamento.jairyaimee@gmail.com` para `memeamajair@gmail.com`. O QR Code
padrão (`DEFAULT_PIX_QR_VALUE`) foi substituído pelo payload BR Code
(copia e cola) correspondente à nova chave, no valor padrão do componente.

Ver também:

- `docs/2026-12-17-substitui-api-de-copia-pix.md` — Clipboard API moderna
  usada para copiar esta chave.
- `docs/2026-12-17-notificacao-liquid-glass-copia-pix.md` — notificação
  exibida ao copiar esta chave.

## Arquivos alterados

- `components/PixCopyBlock.tsx` — constante `PIX_KEY` atualizada para o novo
  e-mail.
- `components/PixQrCode.tsx` — `DEFAULT_PIX_QR_VALUE` substituído pelo novo
  payload BR Code da chave atualizada.
- `docs/2026-12-17-atualiza-chave-pix-e-qrcode.md` — registra esta mudança.

## Motivo

Passar a receber as doações via PIX na nova chave nominal e exibir o QR Code
correspondente a ela, em vez do e-mail anterior/placeholder.
