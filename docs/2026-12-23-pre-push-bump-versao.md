# Hook pre-push para incrementar a versão

**Data:** 2026-12-23

## Resumo

Foi criado um hook nativo do Git (sem Husky) que incrementa o patch da versão do `package.json` a cada push para a `main`.

- `.githooks/pre-push`: script em `sh` POSIX. Só age quando o push é de `refs/heads/main` para `refs/heads/main` e a versão local é igual à versão do remoto. Executa `npm version patch --no-git-tag-version`, cria o commit `chore: incrementa versão para X` e aborta o push uma vez, pedindo um novo `git push`.
- `.gitattributes`: força fim de linha LF em `.githooks/*`, evitando que o `autocrlf` do Windows quebre o script.
- `package.json`: novo script `prepare` (`git config core.hooksPath .githooks || exit 0`), executado no `pnpm install`. Não falha em ambientes sem repositório Git (CI/build).
- `README.md`: nova seção "Versionamento automático (pre-push)".

## Comportamento

- Outras branches, deleção e criação da `main` no remoto: ignorados.
- Bump manual de `minor`/`major` antes do push: a versão local já difere da remota, então o hook não incrementa de novo. Isso também evita loop depois do commit automático.
- `package.json` com alterações não commitadas: o hook aborta o push.
- Sem tag e sem deploy.
- Pular o hook: `git push --no-verify`.

## Arquivos alterados

- `.githooks/pre-push`
- `.gitattributes`
- `package.json`
- `README.md`
- `docs/2026-12-23-pre-push-bump-versao.md`

## Motivo

Automatizar o versionamento sem adicionar dependência (Husky), mantendo o hook versionado no repositório.
