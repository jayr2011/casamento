# Notificação liquid glass para respostas do quiz

**Data:** 2026-12-17

## Resumo

Extraído o toast flutuante em estilo Apple Liquid Glass de
`components/PixCopyBlock.tsx` para o componente reutilizável
`components/LiquidGlassToast.tsx` e aplicado no `components/CoupleQuiz.tsx`
para exibir o feedback de acerto ou erro ao responder cada pergunta.

O antigo banner de resposta abaixo das alternativas foi removido, mantendo
apenas o destaque na alternativa escolhida e o botão isolado "Próxima" / "Ver
Resultado" alinhado à direita. O toast fecha automaticamente após 2,8s ou
imediatamente ao avançar ou reiniciar o quiz, usa cantos responsivos
(`rounded-2xl sm:rounded-full`) para acomodar mensagens maiores no mobile sem
deformar, e teve o anúncio final de `aria-live` corrigido para não somar a
pontuação da última pergunta em duplicidade.

## Arquivos alterados

- `components/LiquidGlassToast.tsx` — novo componente compartilhado com portal,
  `LiquidGlassFilter`, suporte condicional à refração SVG, animação de
  entrada/saída e variantes de sucesso e erro.
- `components/PixCopyBlock.tsx` — refatorado para consumir `LiquidGlassToast`,
  removendo a implementação duplicada inline.
- `components/CoupleQuiz.tsx` — substitui o antigo bloco de feedback de resposta
  pelo `LiquidGlassToast` (com limpeza de timer e fechamento ao avançar/reiniciar),
  mantém o botão "Próxima" / "Ver Resultado" isolado e corrige a contagem final
  no anúncio acessível.
- `docs/2026-12-17-notificacao-liquid-glass-quiz.md` — registra esta mudança.

## Motivo

Padronizar o feedback visual de acerto/erro do quiz com a mesma linguagem
liquid glass usada ao copiar a chave PIX, remover o método antigo de exibição
da resposta e evitar duplicação de lógica entre componentes.
