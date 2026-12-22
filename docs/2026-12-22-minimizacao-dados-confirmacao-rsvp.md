# Minimização de dados na confirmação de presença (RSVP)

**Data:** 2026-12-22

## Resumo

A confirmação de presença passou a enviar apenas `{ "confirmado": true }` no
`PUT /convites/{codigo}/confirmacao`, sem copiar WhatsApp, e-mail, restrição
alimentar e mensagem do convite para o corpo da requisição. O tipo `Invite` do
frontend foi reduzido aos campos públicos (`codigo`, `nome`, `status`,
`criado_em`, `atualizado_em`), acompanhando a minimização implementada na
`casamento-api`, que deixou de expor os campos pessoais nas rotas públicas e
passou a preservar valores omitidos (atualização parcial).

## Motivo

Correção de um finding de segurança de minimização de dados (CWE-359): o
navegador do convidado guardava o convite completo no estado da página e
reenviava os dados pessoais no `PUT`, ampliando a exposição de WhatsApp, e-mail,
restrição alimentar e mensagem sem necessidade — a confirmação só precisa de
`confirmado: true`. O reenvio também podia sobrescrever dados atualizados por
outra pessoa no intervalo entre consulta e confirmação.

## Arquivos alterados

- `components/rsvp/rsvp-api.ts` — `confirmInvitePresence` passa a receber o
  `codigo` (em vez do convite inteiro) e envia somente `{ confirmado: true }`;
  o tipo `Invite` perde os campos `whatsapp`, `email`, `restricao_alimentar` e
  `mensagem`, que a API não devolve mais nas rotas públicas.
- `components/rsvp/useRsvpForm.ts` — chamada ajustada para
  `confirmInvitePresence(invite.codigo)`.
- `docs/2026-12-21-integracao-rsvp-api.md` — atualizado para refletir o corpo
  mínimo do `PUT` e a minimização das respostas públicas da API.
- `docs/2026-12-22-minimizacao-dados-confirmacao-rsvp.md` — este documento.

## Mudança coordenada na API

No repositório `casamento-api` (mesma data): respostas públicas passam a
serializar `ConvitePublico` sem os quatro campos pessoais e o `PUT` de
confirmação passa a tratar o corpo como atualização parcial — campo omitido
preserva o valor salvo, texto preenchido atualiza, `null`/vazio limpa. **A API
precisa ser publicada antes (ou junto) deste frontend**: com a API antiga, o
corpo `{ "confirmado": true }` apagaria os dados opcionais do convite.

## Verificação

- `pnpm run lint` (oxlint) concluído sem erros.
- `pnpm run build` concluído com sucesso (TypeScript incluso).
- `cargo test` na `casamento-api`: 21 testes passando, cobrindo preservação dos
  dados ao confirmar apenas com status, limpeza explícita e ausência dos campos
  pessoais nas respostas públicas.
