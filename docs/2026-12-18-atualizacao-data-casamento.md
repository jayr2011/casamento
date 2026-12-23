# Atualização da data do casamento e contagem regressiva

**Data:** 2026-12-18

## Resumo

Todas as referências à data do casamento, dia da semana, contagem regressiva, prazo de confirmação de presença (RSVP), placeholders `"Em Breve"` e ano do copyright no rodapé foram atualizadas para **22 de Fevereiro de 2027** (segunda-feira, às 16h00, horário de Belém / UTC-3). O prazo de confirmação foi ajustado para até um dia antes do evento (**21 de Fevereiro de 2027**).

As datas históricas do relacionamento e do noivado em _Nossa História_, _Curiosidades_, _Quiz_ e nos marcos anteriores da _Linha do Tempo_ foram mantidas sem alteração.

## Arquivos alterados

- `components/CountdownTimer.tsx` — atualiza `TARGET_TIMESTAMP` para `2027-02-22T16:00:00-03:00`.
- `app/page.tsx` — atualiza o card `"Quando"` (`22 de Fevereiro de 2027` e `Segunda-feira, às 16h00`), o eyebrow do hero e o prazo de RSVP (`21 de Fevereiro de 2027`).
- `components/SiteHeader.tsx` — atualiza a barra superior para `22 de Fevereiro de 2027 • Quinta das Flores`.
- `components/SiteFooter.tsx` — atualiza a data para `22 • Fevereiro • 2027` e o copyright para `2027`.
- `app/confirmacao-rsvp/page.tsx` — substitui `"Em Breve"` por `22 de Fevereiro de 2027` (`Segunda-feira, às 16h00`) e ajusta o prazo no texto de introdução para até um dia antes (`21 de Fevereiro de 2027`).
- `components/StoryTimeline.tsx` — substitui `"Em Breve"` por `22 de Fevereiro de 2027` no marco `"O Grande Dia"`.
- `docs/2026-12-18-atualizacao-data-casamento.md` — registra esta mudança.

## Motivo

Alinhar todas as exibições de data e a contagem regressiva do site com a data confirmada do casamento (`22/02/2027`) e o novo prazo de confirmação de presença (até um dia antes).
