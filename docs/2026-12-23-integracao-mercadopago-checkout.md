# Integração Mercado Pago — Checkout Pro no frontend

Data: 2026-12-23

## Resumo

Integração do fluxo de contribuições de presentes com o Mercado Pago (Checkout Pro).
O convidado escolhe um presente do catálogo ou contribui com valor livre ("caixinha"),
informa nome, valor e recado, e é redirecionado ao checkout hospedado do Mercado Pago.
Ao finalizar, retorna à página `/obrigado` com o status do pagamento.
O PIX direto (copia-e-cola/QR, sem taxas) continua disponível como alternativa.

## Arquivos alterados

- `components/gifts/gifts-api.ts` (novo) — cliente da API de contribuições (`POST /contribuicoes`)
- `components/gifts/GiftPaymentDialog.tsx` (novo) — diálogo reutilizável: formulário, criação da preferência e redirecionamento ao checkout
- `components/GiftsCatalog.tsx` — catálogo passa a usar o `GiftPaymentDialog` com integração real
- `components/gifts/CaixinhaMpButton.tsx` (novo) — opção de valor livre via Mercado Pago
- `app/lista-de-presentes/page.tsx` — inclui a caixinha via MP junto ao PIX direto
- `app/obrigado/page.tsx` (novo) — página de retorno pós-pagamento (Suspense + metadata)
- `components/gifts/ObrigadoContent.tsx` (novo) — conteúdo da página de agradecimento, lê `status`/`collection_status` da query string; versão minimalista, refinamento visual adiado

## Motivo

Permitir que convidados contribuam com presentes em dinheiro por cartão de crédito
(com parcelamento), PIX ou boleto via Mercado Pago, mantendo o PIX direto sem taxas
como opção. A criação da preferência e a confirmação do pagamento (webhook) ficam
na API Rust (`casamento-api`), que persiste as contribuições no Postgres.

## Observações

- Em desenvolvimento, `NEXT_PUBLIC_API_URL` aponta para `http://localhost:8080`;
  em produção, para `https://casamento-api.fly.dev` (padrão em `next.config.ts`)
- A listagem de contribuições no `/admin` foi adiada para a próxima sessão
