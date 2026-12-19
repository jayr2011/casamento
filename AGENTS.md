# Casamento Jair & Aimée

Next.js 16 + React 19 app deployed to Cloudflare Workers via vinext.

## Commands

- `pnpm run dev` — Next.js dev server (Turbopack)
- `pnpm run dev:vinext` — vinext dev server on port 3001 (Vite + workerd, closer to production)
- `pnpm run build` / `pnpm run build:vinext` — production builds
- `pnpm run deploy:vinext` — deploy to Cloudflare Workers
## Padrão de commits
```text
  feat, chore e etc seguido da mensagem em português
```
## Documentação de mudanças

Antes de qualquer mudança chamar a skill grill-me

Sempre que o agente fizer qualquer mudança no projeto, ele deve documentá-la
no diretório `docs/` como um arquivo `.md` contendo a data e o que foi feito.
Caso haja mudanças nessa implementaçao deve editar a doc para ficar igual

- Nome do arquivo: `docs/YYYY-MM-DD-descricao-curta.md`
  (ex: `docs/2026-12-16-ajuste-layout-home.md`)
- Conteúdo obrigatório: data, resumo da mudança, arquivos alterados e motivo
- Preferir um arquivo por mudança; se houver várias mudanças no mesmo dia,
  cada uma tem seu próprio arquivo
- O arquivo de documentação deve ser criado junto com a mudança (mesmo commit)
- Escrever a documentação em português

## Regras do projeto

- Nunca adicionar comentrários so código

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
