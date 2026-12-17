# Documenta uso de skills e regras de documentação

**Data:** 2026-12-17

## Resumo

Atualizadas as regras em `AGENTS.md` para exigir chamar a skill `grill-me`
antes de qualquer mudança no projeto e editar a documentação existente em
`docs/` quando a implementação documentada mudar, mantendo a doc igual à
implementação. Adicionado o `skills-lock.json`, que fixa as skills instaladas
(`grill-me`, `grilling` e `web-design-guidelines`) com suas fontes e commits,
e ignorado o diretório local `.devin/` no `.gitignore`.

## Arquivos alterados

- `AGENTS.md` — adiciona a exigência da skill `grill-me` antes de mudanças e
  a edição da doc correspondente quando a implementação mudar.
- `skills-lock.json` — lock das skills instaladas no projeto.
- `.gitignore` — ignora o diretório local `.devin/`.
- `docs/2026-12-17-documenta-uso-de-skills-e-regras-de-documentacao.md` —
  registra esta mudança.

## Motivo

Garantir que mudanças sejam questionadas/validadas antes de serem feitas e
que a documentação em `docs/` acompanhe fielmente a implementação, além de
fixar de forma reproduzível quais skills estão instaladas.
