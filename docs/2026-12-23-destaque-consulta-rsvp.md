# Destaque visual da consulta do convite no RSVP

**Data:** 2026-12-23

## Resumo

A seção de consulta do convite na página `/confirmacao-rsvp` foi reorganizada e
ampliada para se tornar o ponto focal principal logo na abertura da página,
tanto no desktop quanto no celular.

### Mudanças de layout e hierarquia

- **Ordem das seções em `app/confirmacao-rsvp/page.tsx`:**
  1. Cabeçalho principal (_Confirme sua Presença_) com espaçamento vertical
     mais compacto.
  2. Card centralizado e amplo (`max-w-3xl`) de consulta do convite com faixa
     superior em gradiente sutil, borda, sombra mais presente e aviso compacto de
     _"Dúvidas com o formulário?"_ logo abaixo.
  3. Grade de 3 colunas com os cards informativos (_Cerimônia & Recepção_,
     _Momento Inesquecível_, _Código de Vestimenta_).
  4. Card editorial horizontal do casal (foto à esquerda e citação à direita em
     telas maiores).
  5. Perguntas frequentes (`FaqAccordion`).
- **Escala interna da consulta (`RsvpContactSection`, `RsvpFieldset` e `RsvpForm`):**
  - Legenda _"Consulta do Convite"_ centralizada via nova prop opcional
    `legendClassName`.
  - Novo título editorial centralizado (_"Consulte seu Convite"_) e subtítulo
    objetivo.
  - Campo de código ampliado (`min-h-14 sm:min-h-16`, fonte `text-xl sm:text-2xl`,
    `tracking-[0.28em]`, texto centralizado) sem `maxLength`, preservando a
    normalização de códigos colados com espaços.
  - Botão _"Consultar Convite"_ com mais destaque e texto auxiliar atualizado
    para informar que a confirmação ou recusa ocorre na próxima etapa.

## Motivo

Na disposição anterior, a consulta do convite ficava abaixo dos três cards
informativos, dividia espaço lateral com o card alto da foto (ficando depois
dele no celular) e apresentava um campo padrão de pouco destaque visual.

## Arquivos alterados

- `app/confirmacao-rsvp/page.tsx` — reordena seções, destaca o card de consulta
  e transforma o bloco da foto do casal em card editorial horizontal.
- `components/rsvp/RsvpFieldset.tsx` — adiciona prop opcional `legendClassName`.
- `components/rsvp/RsvpContactSection.tsx` — centraliza cabeçalho, label e
  erro, adiciona título editorial e amplia o campo de código.
- `components/RsvpForm.tsx` — ajusta espaçamento, padding do botão e texto
  auxiliar da etapa de consulta.
- `docs/2026-12-23-destaque-consulta-rsvp.md` — registra esta mudança.

## Verificação

- `pnpm exec oxfmt` nos arquivos alterados e no novo doc — formatação aplicada.
- `rtk bypass pnpm run lint` (`oxlint`) — 0 erros e 0 avisos.
- `pnpm run build` (Next.js) — compilação e verificação de tipos concluídas.
- `pnpm run build:vinext` (Vinext/Vite) — build de produção concluído.
