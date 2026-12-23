# Casamento Jair & Aimée

Portal oficial do casamento de **Jair & Aimée**, desenvolvido como uma experiência editorial, responsiva e interativa para convidados.

O site centraliza informações do evento, a história do casal, curiosidades, lista de presentes com PIX e confirmação de presença (RSVP).

## Funcionalidades

- **Página inicial** com informações essenciais da cerimônia, contagem regressiva e atalhos para as principais seções.
- **Nossa História** com carrossel de fotos, narrativa do relacionamento, linha do tempo e galeria de memórias.
- **Curiosidades** com estatísticas do casal, abas interativas, carrossel de momentos e quiz.
- **Lista de Presentes** com catálogo de itens para o novo lar, contribuição de valor livre, modal de recado e área para PIX direto.
- **RSVP** com consulta do convite pelo código, visualização do status atual e confirmação de presença persistida na API.
- **Interface responsiva** com navegação principal, navegação inferior em dispositivos móveis e componentes acessíveis.

## Stack

- [Next.js 16](https://nextjs.org/) + [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/) e componentes no padrão shadcn/ui
- [Phosphor Icons](https://phosphoricons.com/)
- [Vite](https://vite.dev/) + [Vinext](https://vinext.dev/) para build/execução alternativa
- [Cloudflare Workers](https://workers.cloudflare.com/) para deploy e cache estático com Workers Static Assets

## Rotas

| Rota                  | Descrição                                      |
| --------------------- | ---------------------------------------------- |
| `/`                   | Página inicial e hub de navegação              |
| `/nossa-historia`     | História do casal, linha do tempo e galeria    |
| `/curiosidades`       | Curiosidades, bastidores e quiz interativo     |
| `/lista-de-presentes` | Catálogo de presentes e PIX                    |
| `/confirmacao-rsvp`   | Confirmação de presença e perguntas frequentes |

## Requisitos

- Node.js na versão definida em `.nvmrc` (**26**)
- pnpm

## Instalação

```bash
pnpm install --frozen-lockfile
```

## Desenvolvimento

### Next.js

```bash
pnpm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

### Vinext + Vite

```bash
pnpm run dev:vinext
```

A aplicação ficará disponível em `http://localhost:3001`.

## Integração com a API de RSVP

O frontend consulta e confirma convites na API Rust do projeto `casamento-api`.
Em desenvolvimento, quando nenhuma variável é definida, ele usa
`http://localhost:8080` como endereço da API. Em produção, o endereço padrão é
`https://casamento-api.fly.dev`.

Para apontar para outro endereço, defina `NEXT_PUBLIC_API_URL` antes do build:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Como a variável é pública, o valor é embutido no bundle do navegador durante o
build. Variáveis configuradas apenas no runtime do Worker da Cloudflare não
alteram esse bundle; em produção, libere a origem do site no CORS da API.

## Scripts

| Comando                  | Descrição                                       |
| ------------------------ | ----------------------------------------------- |
| `pnpm run dev`           | Inicia o servidor de desenvolvimento do Next.js |
| `pnpm run build`         | Gera o build de produção do Next.js             |
| `pnpm run start`         | Inicia o build do Next.js em modo produção      |
| `pnpm run lint`          | Executa o oxlint                                |
| `pnpm run dev:vinext`    | Inicia o ambiente Vinext/Vite na porta 3001     |
| `pnpm run build:vinext`  | Gera o build Vinext/Vite                        |
| `pnpm run start:vinext`  | Visualiza o build Vinext/Vite                   |
| `pnpm run deploy:vinext` | Faz deploy para Cloudflare usando Vinext        |

## Versionamento automático (pre-push)

O projeto usa um hook nativo do Git (sem Husky) em `.githooks/pre-push` para
incrementar a versão do `package.json` a cada push para a `main`.

O `pnpm install` executa o script `prepare`, que configura
`git config core.hooksPath .githooks`. Para ativar manualmente:

```bash
git config core.hooksPath .githooks
```

Como funciona:

1. Ao rodar `git push` para a `main`, o hook compara a versão do `package.json`
   com a versão que já está no remoto.
2. Se forem iguais, ele executa `npm version patch --no-git-tag-version` (por
   exemplo, `0.9.0` → `0.9.1`) e cria o commit `chore: incrementa versão para X`.
3. O push é abortado uma vez, porque o Git já definiu quais commits enviar antes
   de rodar o hook. Basta rodar `git push` novamente para enviar o commit da
   versão.

Regras:

- Pushes para outras branches e a criação da `main` no remoto são ignorados.
- Para incrementar `minor` ou `major`, rode antes
  `npm version minor --no-git-tag-version` (ou `major`) e faça o commit. Como a
  versão local já será diferente da remota, o hook não incrementa de novo.
- Se o `package.json` tiver alterações não commitadas, o hook aborta o push.
- Nenhuma tag é criada e nenhum deploy é disparado.
- Para ignorar o hook em uma situação pontual, use `git push --no-verify`.

## Estrutura do projeto

```text
app/                         Rotas e layout da aplicação
  confirmacao-rsvp/          Página de confirmação de presença
  curiosidades/              Página de curiosidades e quiz
  lista-de-presentes/        Página da lista de presentes
  nossa-historia/            Página da história do casal
components/                  Componentes de interface e seções interativas
  rsvp/                      Estado, validação e seções do formulário RSVP
  ui/                        Componentes base de UI
lib/                         Utilitários compartilhados
cloudflare.config.ts         Configuração do worker Cloudflare
vite.config.ts               Configuração Vinext/Vite/Cloudflare
next.config.ts               Configuração Next.js
```

## Configurações específicas do evento

Alguns dados do evento estão centralizados diretamente nos componentes:

- Data/hora usada na contagem regressiva: `components/CountdownTimer.tsx`
- Chave PIX exibida e copiada: `components/PixCopyBlock.tsx`
- Valor padrão do QR Code PIX: `components/PixQrCode.tsx`
- Opções e validações do RSVP: `components/rsvp/rsvp-config.ts`
- Itens do catálogo de presentes: `components/GiftsCatalog.tsx`

## Observações de implementação

- O formulário de RSVP consulta o convite pelo código e persiste a confirmação positiva na API. A recusa existe na API, mas ainda não foi exposta nesta etapa do frontend. A API não armazena nenhum dado pessoal além do nome oficial do convidado.
- O modal de presentes valida os dados e exibe o estado de sucesso no navegador, mas não envia as informações para um backend ou serviço externo.
- O QR Code PIX usa um valor padrão de demonstração em `PixQrCode.tsx`; substitua pelo payload PIX real antes da publicação final.
- As imagens do casal são carregadas de URLs externas do Googleusercontent/Unsplash.
- O deploy em Cloudflare utiliza um único worker (`casamento-jair-aimee`) com cache estático via Workers Static Assets, configurado em `cloudflare.config.ts`.

## Verificação

Antes de publicar alterações, execute:

```bash
pnpm run lint
pnpm run build
```

Para validar o build voltado à Cloudflare/Vinext:

```bash
pnpm run build:vinext
```
