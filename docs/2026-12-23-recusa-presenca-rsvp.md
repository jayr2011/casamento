# Recusa de presença no fluxo de RSVP

**Data:** 2026-12-23

## Resumo

Adicionado o suporte à recusa de presença (`confirmado: false`) na revisão do
convite do formulário de RSVP. O convidado agora pode confirmar ou recusar sua
presença diretamente pela interface, e também alterar uma resposta já registrada
para o status oposto.

### Comportamento implementado

- `updateInvitePresence(codigo, confirmado)` substituiu `confirmInvitePresence`,
  enviando `PUT /convites/{codigo}/confirmacao` com `{ confirmado: true }` ou
  `{ confirmado: false }`.
- Na etapa de revisão (`RsvpInviteReview`):
  - **Pendente:** exibe os botões `Confirmar Presença` (primário) e
    `Não Poderei Comparecer` (`outline`), além de `Usar Outro Código` (`ghost`).
  - **Confirmado:** exibe apenas `Não Poderei Comparecer` (`outline`) e
    `Usar Outro Código` (`ghost`), com texto explicando que é possível alterar
    a resposta.
  - **Recusado:** exibe apenas `Confirmar Presença` (primário) e
    `Usar Outro Código` (`ghost`), com texto explicando que é possível confirmar
    se os planos mudarem.
  - Durante o envio, todos os botões ficam desabilitados e apenas o botão
    acionado mostra o texto de carregamento (`Confirmando...` ou
    `Registrando recusa...`).
- O envio é imediato ao clicar (sem etapa extra de confirmação), já que o
  convidado pode retornar e atualizar a resposta a qualquer momento.
- Na tela final (`RsvpSuccessState`), o título, a mensagem e o anúncio
  `aria-live` se adaptam ao status retornado pela API, exibindo uma mensagem
  acolhedora de recusa quando `status === "recusado"` e mantendo os botões
  `Voltar ao Convite` e `Consultar Outro Código`.

## Motivo

A API já aceitava `true` e `false` no endpoint de confirmação, mas a interface
expunha apenas a confirmação positiva. Permitir a recusa pela interface dá mais
visibilidade ao planejamento dos noivos e evita respostas pendentes de convidados
que já sabem que não poderão comparecer.

## Arquivos alterados

- `components/rsvp/rsvp-api.ts` — substitui `confirmInvitePresence` por
  `updateInvitePresence(codigo, confirmado)`.
- `components/rsvp/useRsvpForm.ts` — adiciona ação `"decline"`, helper
  `submitPresence(confirmado)`, `declinePresence` e anúncio `aria-live`
  específico para recusa.
- `components/rsvp/RsvpInviteReview.tsx` — exibe botões contextuais por status
  com hierarquia visual e estados de carregamento individuais.
- `components/rsvp/RsvpSuccessState.tsx` — adapta título e descrição conforme o
  status salvo (`confirmado` ou `recusado`).
- `components/RsvpForm.tsx` — conecta `declinePresence`, `pendingAction` e
  `status` aos componentes de revisão e sucesso.
- `README.md` — atualiza a descrição do RSVP e remove a observação de que a
  recusa não estava exposta no frontend.
- `docs/2026-12-23-recusa-presenca-rsvp.md` — registra esta mudança.

## Verificação

- `pnpm run fmt` — formatação aplicada.
- `pnpm run lint` (oxlint) — sem erros ou avisos.
- `pnpm run build` (Next.js) — compilação e verificação de tipos concluídas.
- `pnpm run build:vinext` (Vinext/Vite) — build de produção concluído.
