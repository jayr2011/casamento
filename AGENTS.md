# Casamento Jair & Aimée

Next.js 16 + React 19 app deployed to Cloudflare Workers via vinext.

## Commands

- `npm run dev` — Next.js dev server (Turbopack)
- `npm run dev:vinext` — vinext dev server on port 3001 (Vite + workerd, closer to production)
- `npm run build` / `npm run build:vinext` — production builds
- `npm run deploy:vinext` — deploy to Cloudflare Workers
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
