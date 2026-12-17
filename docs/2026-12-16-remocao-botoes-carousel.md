# Mudanças no carrossel da página Nossa História

**Data:** 2026-12-16

## Resumo

Duas mudanças no carrossel de capítulos da página Nossa História
(`StoryCarousel`):

1. **Remoção dos botões de controle** — removidos os botões "Anterior",
   "Próximo" e "Pausar/Retomar". O carrossel passou a ser exclusivamente
   automático (troca a cada 6 segundos), mantendo os indicadores de posição
   (bolinhas) no canto inferior direito como forma de navegação manual.
2. **Aumento do tamanho** — o carrossel ficou mais largo e mais alto:
   a seção que o envolve passou de `max-w-6xl` para `max-w-7xl` e as
   proporções dos slides mudaram de `aspect-4/3 sm:aspect-21/9` para
   `aspect-4/5 sm:aspect-16/9`.

## Arquivos alterados

- `components/StoryCarousel.tsx` — removidos os botões "Anterior",
  "Próximo" e "Pausar/Retomar", o estado `userPaused`, as funções
  `handlePrev`/`handleNext` e o import de `Button` (ficou sem uso);
  proporção dos slides alterada para `aspect-4/5 sm:aspect-16/9`.
- `app/nossa-historia/page.tsx` — seção do carrossel ampliada de
  `max-w-6xl` para `max-w-7xl`.
- `docs/2026-12-16-remocao-botoes-carousel.md` — este arquivo.

## Motivo

Simplificar a interface e dar mais destaque visual ao carrossel: os botões
sobrepostos cobriam o título e o conteúdo dos slides, especialmente no
mobile, e o formato anterior (21:9 no desktop) deixava as fotos pequenas
demais para o conteúdo editorial da página. O carrossel continua pausando
automaticamente ao passar o mouse, ao receber foco de teclado ou quando o
usuário prefere movimento reduzido (`prefers-reduced-motion`), preservando
a acessibilidade.
