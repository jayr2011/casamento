# Migração de Response Store para Static Assets Adapter

**Data:** 2026-12-19

## Resumo

O cache do Vinext na Cloudflare foi migrado de `responseStoreAdapter()` (Worker auxiliar + R2 + Durable Object SQLite) para `staticAssetsAdapter()`, mantendo apenas um único Worker (`casamento-jair-aimee`) servindo as rotas pré-renderizadas diretamente dos Workers Static Assets:

- Removida a configuração do Worker auxiliar `casamento-jair-aimee-response-store` e o binding de R2/service binding em `cloudflare.config.ts`, preservando `observability`, `compatibilityDate`, `assets` e `env.ASSETS`.
- Substituído `responseStoreAdapter()` por `cache: { cdn: staticAssetsAdapter() }` e removido `auxiliaryWorkers` em `vite.config.ts`.
- Removidos o script `deploy:response-store`, a flag `--warm-cache` de `deploy:vinext` e a dependência direta `@cloudflare/workers-response-store` em `package.json`, atualizando `pnpm-lock.yaml`.
- Atualizada a documentação em `README.md` e `docs/2026-12-18-habilita-observabilidade-workers.md`.

## Arquivos alterados

- `cloudflare.config.ts` — simplificado para um único Worker (`casamento-jair-aimee`) com binding `ASSETS` e `observability`.
- `vite.config.ts` — configurado `staticAssetsAdapter()` em `vinext({ cache: { cdn: staticAssetsAdapter() } })` e removido `auxiliaryWorkers`.
- `package.json` — removido `deploy:response-store`, simplificado `deploy:vinext` para `vinext-cloudflare deploy` e removida a dependência `@cloudflare/workers-response-store`.
- `pnpm-lock.yaml` — sincronizado após remoção da dependência direta `@cloudflare/workers-response-store`.
- `README.md` — atualizada a descrição da stack, tabela de scripts, estrutura e observações de deploy.
- `docs/2026-12-18-habilita-observabilidade-workers.md` — atualizado para refletir a existência de apenas um Worker.
- `docs/2026-12-19-migracao-static-assets-adapter.md` — registra esta mudança.

## Motivo

Todas as rotas do site são 100% estáticas/pré-renderizadas (`revalidate: false`), e o R2 não estava habilitado na conta Cloudflare (erro `[10042]` / `[10085]`). Usar `staticAssetsAdapter()` elimina a necessidade de ativar R2, criar bucket ou manter um segundo Worker auxiliar, simplificando o deploy para um único comando (`pnpm run deploy:vinext`).
