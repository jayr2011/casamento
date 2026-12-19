# Padronização de configuração do pnpm e documentação

**Data:** 2026-12-18

## Resumo

A configuração de gerenciador de pacotes do projeto foi padronizada para uso exclusivo do `pnpm`:

- Remoção do lockfile duplicado `package-lock.json`, mantendo apenas `pnpm-lock.yaml`.
- Definição explícita de `allowBuilds.workerd: true` em `pnpm-workspace.yaml`, substituindo o placeholder `set this to true or false` e preservando `minimumReleaseAgeExclude`.
- Adição de `"packageManager": "pnpm@12.29.0"` e `"engines": { "node": "^22.23.0 || ^24.22.0 || ^26.12.0" }` em `package.json` (alinhado ao requisito do pacote `cf` e compatível com `.nvmrc` em `26.15.0`).
- Padronização dos comandos em `README.md` e `AGENTS.md` para `pnpm` (incluindo a troca de `pnpm ci` por `pnpm install --frozen-lockfile` e a correção de `oxlin` para `oxlint`).

## Arquivos alterados

- `package-lock.json` — removido para evitar divergência com `pnpm-lock.yaml`.
- `pnpm-lock.yaml` — atualizado após adição de `packageManager` no `package.json` (seção de dependências do gerenciador de pacotes) e build de `workerd`.
- `pnpm-workspace.yaml` — `workerd` alterado para `true` em `allowBuilds`.
- `package.json` — adicionados os campos `packageManager` e `engines`.
- `README.md` — requisitos, comando de instalação e tabela de scripts atualizados para `pnpm` e correção de `oxlint`.
- `AGENTS.md` — comandos atualizados de `npm run` para `pnpm run`.
- `docs/2026-12-18-padronizacao-pnpm-e-lockfile.md` — registra esta mudança.

## Motivo

Evitar divergência de dependências entre lockfiles distintos em CI/deploy, eliminar o placeholder inválido em `pnpm-workspace.yaml`, explicitar as versões de `pnpm` e Node.js exigidas pelo projeto e manter a documentação consistente com os comandos reais do repositório.
