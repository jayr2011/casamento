# Botões em estilo Liquid Glass

**Data:** 2026-12-18

## Resumo

Todas as variantes do componente `<Button>` foram migradas para o estilo Apple Liquid Glass em CSS puro (`backdrop-filter`, borda translúcida, brilho especular superior via `::before`, sombras internas/externas e resposta tátil com mola `linear(...)` no `:active`), preservando a cor original de cada variante em versão translúcida:

- Tons escuros (`default`, `primary` e a nova variante `gold`): ~80–82% de opacidade para manter leitura e contraste do texto claro.
- Tons claros (`secondary`, `champagne`, `surface` e `icon`): ~55–68% de opacidade com borda clara nítida e brilho especular.
- Variantes discretas (`outline` e `ghost`): vidro leve no `outline` e efeito aplicado apenas no `:hover` no `ghost`.

Também foram mantidos os fallbacks de acessibilidade para `prefers-reduced-motion`, `prefers-reduced-transparency` e `forced-colors`, e o foco visível passou a usar `outline` para não conflitar com o `box-shadow` do vidro.

## Arquivos alterados

- `app/globals.css` — adiciona `.liquid-glass-btn`, as classes de variante (`default`, `primary`, `gold`, `secondary`, `champagne`, `surface`, `icon`, `outline`, `ghost`), transição com mola e fallbacks de transparência reduzida e alto contraste.
- `components/ui/button.tsx` — migra o `cva` para usar as classes `.liquid-glass-btn-*` e adiciona a variante `gold`.
- `components/PixCopyBlock.tsx` — usa `variant="gold"` no botão de copiar chave PIX do bloco escuro, removendo o override inline de cor.
- `app/curiosidades/page.tsx` — remove overrides inline de fundo, borda e sombra nos dois botões do banner escuro para preservar o acabamento de vidro.
- `components/CoupleQuiz.tsx` — remove overrides de fundo e `shadow-none` no botão "Refazer Quiz".
- `components/SiteHeader.tsx` — remove overrides de sombra nos botões do cabeçalho.
- `components/RsvpForm.tsx` — remove overrides de sombra no botão de envio do formulário.
- `components/GiftsCatalog.tsx` — remove overrides de sombra nos botões "Presentear" e "Confirmar & Ir para Pagamento".
- `docs/2026-12-18-botoes-liquid-glass.md` — registra esta mudança.

## Motivo

Alinhar todos os botões do site à mesma linguagem visual Liquid Glass já utilizada no menu mobile (`MobileBottomNav`) e nas notificações (`LiquidGlassToast`), mantendo a identidade cromática original de cada botão, boa legibilidade sobre os fundos claros e escuros, compatibilidade no Safari/iOS sem filtro SVG por botão e consistência entre todos os 18 usos de `<Button>`.
