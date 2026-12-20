# Simplificação do formulário de RSVP

**Data:** 2026-12-19

## Resumo

O formulário de confirmação de presença foi simplificado para conter apenas os dois campos necessários para a futura validação no backend (`Nome Completo do Convidado` e `Código do Convite`), além do botão de confirmação:

- Atualizados os tipos e a validação em `components/rsvp/rsvp-config.ts` para manter somente `fullName` (mínimo de 2 caracteres após `.trim()`) e `inviteCode` (mínimo de 3 caracteres após `.trim()`).
- Simplificado `components/rsvp/useRsvpForm.ts` para gerenciar apenas `values` (`fullName` e `inviteCode`), refs, erros, anúncios de acessibilidade e estado de envio.
- Atualizado `components/rsvp/RsvpContactSection.tsx` para remover os campos de WhatsApp e E-mail, adicionar o campo `Código do Convite` (texto livre sem máscara rígida) e ajustar a legenda para `"Seus Dados"`.
- Simplificado `components/rsvp/RsvpSuccessState.tsx` para exibir uma mensagem única de confirmação sem depender do estado de presença.
- Atualizado `components/RsvpForm.tsx` para renderizar apenas `RsvpContactSection` e o botão de envio (preservando a responsividade mobile), com o texto auxiliar `"Utilize o código informado no seu convite físico ou digital."`.
- Removidos os componentes não utilizados `components/rsvp/RsvpAttendanceSection.tsx` e `components/rsvp/RsvpMessageSection.tsx`.

## Arquivos alterados

- `components/rsvp/rsvp-config.ts` — mantém apenas tipos e validação de `fullName` e `inviteCode`.
- `components/rsvp/useRsvpForm.ts` — simplifica o estado e validação do formulário para os dois campos.
- `components/rsvp/RsvpContactSection.tsx` — substitui WhatsApp e E-mail pelo campo `Código do Convite` e remove a numeração da legenda.
- `components/rsvp/RsvpSuccessState.tsx` — remove a prop `attendance` e exibe mensagem única de sucesso.
- `components/RsvpForm.tsx` — remove as seções extras, separadores e texto de e-mail, mantendo apenas os dois campos e o botão responsivo.
- `components/rsvp/RsvpAttendanceSection.tsx` — removido.
- `components/rsvp/RsvpMessageSection.tsx` — removido.
- `docs/2026-12-19-simplificacao-formulario-rsvp.md` — registra esta mudança.

## Motivo

Adequar o formulário de RSVP para exigir apenas o nome completo do convidado e o código do convite, preparando a interface para a futura lógica de confirmação no backend.
