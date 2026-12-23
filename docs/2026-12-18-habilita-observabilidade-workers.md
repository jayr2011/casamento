# Habilita observabilidade (logs e traces) no Worker

**Data:** 2026-12-18

## Resumo

A observabilidade da Cloudflare foi habilitada no Worker `casamento-jair-aimee` em `cloudflare.config.ts`:

- `enabled: true`
- `redactQueryString: true`
- `logs: { enabled: true, headSamplingRate: 1 }`
- `traces: { enabled: true, headSamplingRate: 0.01 }`

_(Atualizado em 2026-12-19: com a migração para `staticAssetsAdapter()`, o Worker auxiliar `casamento-jair-aimee-response-store` foi removido e a configuração de `observability` permanece diretamente no Worker principal.)_

## Arquivos alterados

- `cloudflare.config.ts` — adicionada a configuração de `observability` no Worker `casamento-jair-aimee`.
- `docs/2026-12-18-habilita-observabilidade-workers.md` — registra esta mudança.

## Motivo

Atender ao padrão de produção da Cloudflare Workers com logs e traces habilitados, controlar volume/custo de traces com amostragem de 1% e evitar exposição de query strings em URLs registradas.
