# Ajuste de responsividade no botão de confirmação do RSVP

**Data:** 2026-12-19

## Resumo

O botão de envio do formulário de confirmação de presença (`"Confirmar Presença no Casamento"`) foi ajustado para evitar overflow horizontal em telas mobile estreitas, mantendo o texto completo e o formato cápsula (`rounded-full`) em todos os tamanhos:

- Aplicadas as classes `whitespace-normal` e `text-center` no `<Button>` para sobrescrever o `whitespace-nowrap` padrão de `components/ui/button.tsx`.
- Adicionados `min-w-0` e `text-balance` no `<span>` do texto para equilibrar a quebra de linha em telas pequenas.
- Ajustados padding, espaçamento, tipografia, tracking e tamanho do ícone de forma responsiva (`px-5 py-3.5 sm:px-8 sm:py-4`, `text-label-md sm:text-label-lg`, `tracking-wide sm:tracking-wider`, `gap-2 sm:gap-3` e `h-4 w-4 sm:h-5 sm:w-5`), preservando exatamente o visual original a partir do breakpoint `sm:` (640px).

## Arquivos alterados

- `components/RsvpForm.tsx` — torna o botão de confirmação de presença responsivo para larguras mobile estreitas.
- `docs/2026-12-19-ajuste-responsividade-botao-rsvp.md` — registra esta mudança.

## Motivo

O `whitespace-nowrap` herdado do componente `<Button>`, somado ao texto longo em caixa alta com `tracking-wider` e padding horizontal largo (`px-8`), fazia o conteúdo ultrapassar a largura útil do card em viewports mobile menores (entre ~320px e ~517px).
