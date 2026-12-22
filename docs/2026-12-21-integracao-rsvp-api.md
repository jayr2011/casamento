# Integração do RSVP com a API

**Data:** 2026-12-21

## Resumo

O formulário de confirmação de presença deixou de ser apenas um mock local e passou
a consultar e persistir dados na API Rust de convites.

O novo fluxo acontece em duas etapas visíveis para o convidado:

1. O convidado informa apenas o código do convite; o frontend consulta
   `GET /convites/{codigo}`, exibe o nome oficial e o status atual do convite.
2. Ao confirmar a revisão, o frontend envia `PUT /convites/{codigo}/confirmacao`
   apenas com `{ "confirmado": true }`; os dados opcionais já existentes no
   convite são preservados pela API (atualização parcial implementada em
   2026-12-22). A tela de sucesso só aparece depois da confirmação ser persistida
   pela API.

Desde 2026-12-22, as respostas públicas da API são minimizadas: o convite traz
apenas `codigo`, `nome`, `status`, `criado_em` e `atualizado_em`, sem WhatsApp,
e-mail, restrição alimentar ou mensagem.

O campo de nome digitado foi removido porque a regra decidida foi que o código é
suficiente para identificar o convite; o nome exibido passa a ser o nome oficial
retornado pela API. Convites já respondidos podem ser atualizados para confirmado,
seguindo a reedição permitida pela API.

## Arquivos alterados

- `components/rsvp/rsvp-api.ts` — novo cliente da API com tipos do convite,
  tratamento de erros, consulta e confirmação.
- `components/rsvp/rsvp-config.ts` — validação do código com 8 caracteres e o
  alfabeto gerado pela API, além de normalização para maiúsculas.
- `components/rsvp/useRsvpForm.ts` — novo estado do fluxo em etapas, integração
  assíncrona, erros, reedição e confirmação persistida.
- `components/rsvp/RsvpContactSection.tsx` — remove o campo de nome e mantém
  apenas a consulta pelo código.
- `components/rsvp/RsvpInviteReview.tsx` — nova etapa de revisão com nome oficial,
  status atual e ação de confirmação/atualização.
- `components/rsvp/RsvpSuccessState.tsx` — mensagem de sucesso real após persistência
  e ações para voltar ao convite ou consultar outro código.
- `components/RsvpForm.tsx` — alterna entre consulta, revisão e sucesso.
- `README.md` — documenta a integração, `NEXT_PUBLIC_API_URL` e o escopo atual.
- `docs/2026-12-21-integracao-rsvp-api.md` — registra esta mudança.

## Motivo

Alinhar a regra de negócio do frontend com a API, fazendo a confirmação positiva
ser persistida no banco em vez de apenas simular sucesso no navegador.

## Escopo não incluído

- Recusa de presença pela interface.
- Edição dos campos opcionais WhatsApp, e-mail, restrição alimentar e mensagem.
- Validação do nome digitado, já que o código do convite é suficiente nesta etapa.

## Verificação

- `pnpm run lint` concluído com sucesso.
- `pnpm run build` concluído com sucesso.
- `pnpm run build:vinext` concluído com sucesso.
- Teste manual com API local e frontend Next.js: consulta de convite, confirmação,
  persistência do status `confirmado`, exibição de convite já confirmado, atualização
  de convite recusado, preservação dos campos opcionais e erro para código inexistente.
