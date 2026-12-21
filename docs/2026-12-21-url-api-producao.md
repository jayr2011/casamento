# URL padrão da API em produção

**Data:** 2026-12-21

## Resumo

A integração de RSVP passou a usar `https://casamento-api.fly.dev` como endereço
padrão da API em builds de produção. Em desenvolvimento, o padrão continua sendo
`http://localhost:8080`.

A variável `NEXT_PUBLIC_API_URL` continua disponível como override. O valor final
é resolvido no `next.config.ts` e embutido no bundle do navegador durante o build,
seguindo o comportamento das variáveis públicas do Next.js e do vinext.

Variáveis configuradas apenas no runtime do Worker da Cloudflare não são usadas
por esse fluxo, porque o formulário roda no navegador e chama a API diretamente.

## Arquivos alterados

- `next.config.ts` — define o fallback por ambiente e garante que
  `NEXT_PUBLIC_API_URL` sempre tenha um valor público embutido no build.
- `components/rsvp/rsvp-api.ts` — passa a consumir a URL pública já resolvida,
  sem fallback local fixo no cliente.
- `README.md` — documenta o endereço de produção, o override e a diferença em
  relação às variáveis runtime da Cloudflare.
- `docs/2026-12-21-url-api-producao.md` — registra esta mudança.

## Motivo

A API Rust foi publicada em `https://casamento-api.fly.dev`. Como o deploy do
frontend compila o bundle antes de enviá-lo à Cloudflare, a URL precisa estar
disponível em tempo de build para que a aplicação produzida aponte para a API
correta sem depender de configuração manual no painel da Cloudflare.

## Verificação

- `pnpm run lint` concluído com sucesso.
- `pnpm run build` concluído com sucesso.
- `pnpm run build:vinext` concluído com sucesso.
- Resolução do `next.config.ts` confirmada para desenvolvimento
  (`http://localhost:8080`), produção (`https://casamento-api.fly.dev`) e override
  por `NEXT_PUBLIC_API_URL`.
- Bundles de produção do Next.js e do vinext inspecionados com
  `https://casamento-api.fly.dev` embutido, sem `http://localhost:8080` e sem
  leitura runtime de `process.env.NEXT_PUBLIC_API_URL` no navegador.
- API de produção respondeu `404` esperado para um código inexistente, confirmando
  alcance HTTPS; CORS confirmado para `https://jairmeme.com.br`.
- `pnpm run deploy:vinext` concluído com sucesso.
- Teste manual em `https://jairmeme.com.br/confirmacao-rsvp` com o código
  inexistente `ZZZZZZZZ`: o frontend exibiu "Convite não encontrado. Confira o
  código informado.", confirmando que o navegador conseguiu chamar a API de
  produção e interpretar a resposta.

## Observação

O CORS da API está liberado para `https://jairmeme.com.br` e
`https://www.jairmeme.com.br`, mas não para o endereço `workers.dev` do Worker.
O domínio principal do site está funcional; o endereço `workers.dev` deve ser
tratado apenas como URL técnica de deploy, a menos que essa origem também seja
liberada na API.
