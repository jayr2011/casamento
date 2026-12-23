# Página de administração de convites e link RSVP com código

**Data:** 2026-12-23

## Resumo

Criada a página `/admin` para gerenciar os convites do casamento: criar convites
em lote, acompanhar o status dos convidados, copiar links/mensagens prontas e
excluir convites. A página de confirmação (`/confirmacao-rsvp`) passou a aceitar
o parâmetro `?codigo=` na URL, pré-preenchendo o campo e buscando o convite
automaticamente — é o que viabiliza o compartilhamento por link.

### Autenticação

O administrador digita o token administrativo da API na tela de login. O token
fica salvo apenas no `sessionStorage` (descartado ao fechar a aba) e o navegador
chama a API diretamente — o CORS da API já libera o domínio de produção. Antes de
entrar, o token é validado com uma chamada real a `GET /convites`. Se qualquer
operação retornar `401`, a sessão é encerrada com aviso.

### Funcionalidades da página `/admin`

- **Contagens** no topo: total, confirmados, pendentes e recusados.
- **Criação em lote:** um nome por linha na textarea; linhas vazias são ignoradas
  e o botão mostra a quantidade que será criada. Após criar, uma seção
  "Criados agora — copie e envie" lista os novos convites com botões de cópia.
- **Listagem** completa com busca por nome e filtro por status (todos, pendentes,
  confirmados, recusados), além de botão de atualizar.
- **Por convite:** copiar link (`<origem>/confirmacao-rsvp?codigo=XXXX`), copiar
  mensagem pronta para WhatsApp (com nome, data, local, link e código) e excluir.
- **Exclusão** com diálogo de confirmação; se o convite já tem resposta
  registrada, o diálogo avisa antes de excluir.
- Feedback por toast (`LiquidGlassToast`, mesmo componente da lista de presentes).

A página usa `use(browser())` do React 19.3 dentro de `<Suspense>`: o HTML
pré-renderizado contém apenas o fallback ("Carregando administração...") e todo o
conteúdo é renderizado no navegador — não há como vazar estado de sessão no HTML
estático. Os metadados trazem `robots: noindex, nofollow` e a rota não aparece em
nenhuma navegação pública.

### Link RSVP com código

`useRsvpForm` ganhou um efeito de montagem que lê `codigo` de
`window.location.search` (sem `useSearchParams`, portanto sem impacto na
pré-renderização estática da página). Se o parâmetro existir e tiver formato
válido, o campo é preenchido e a consulta é disparada automaticamente; inválido
ou ausente, o fluxo manual permanece inalterado. A lógica de busca foi extraída
para `lookupInvite`, compartilhada entre o envio manual e o automático.

## Motivo

Os noivos precisam criar os convites e acompanhar as confirmações sem usar a
API por linha de comando. O link com código evita que cada convidado precise
digitar os 8 caracteres manualmente — basta enviar a mensagem pronta pelo
WhatsApp.

## Arquivos alterados

- `app/admin/page.tsx` — nova rota `/admin` com `<Suspense>` e metadados `noindex`.
- `components/admin/AdminApp.tsx` — shell browser-only (`use(browser())`), estado
  do token em `sessionStorage`, alterna login/dashboard.
- `components/admin/AdminLogin.tsx` — formulário do token com validação real.
- `components/admin/AdminDashboard.tsx` — contagens, seção de criados, diálogo de
  exclusão e toasts.
- `components/admin/AdminCreateCard.tsx` — criação em lote (um nome por linha).
- `components/admin/AdminInviteList.tsx` — listagem com busca, filtro e ações.
- `components/admin/InviteCopyButtons.tsx` — copiar link e copiar mensagem.
- `components/admin/admin-api.ts` — cliente da API com `Bearer` (listar, criar,
  excluir) e erro com flag `unauthorized`.
- `components/admin/admin-config.ts` — chave do storage, rótulos de status,
  montagem do link e da mensagem de WhatsApp, parser de nomes.
- `components/admin/useAdminInvites.ts` — hook de dados da listagem (carregar,
  criar, excluir, tratar `401`).
- `components/admin/useToast.ts` — hook de feedback com `LiquidGlassToast`.
- `components/rsvp/useRsvpForm.ts` — leitura de `?codigo=` e extração de
  `lookupInvite`.
- `tsconfig.json` — `esModuleInterop` adicionado automaticamente pelo
  `next build` (mudança obrigatória do Next.js 16).
- `docs/2026-12-23-pagina-admin-convites.md` — este documento.

## Verificação

- `pnpm run lint` (oxlint): sem avisos.
- `oxfmt --check` nos arquivos novos/alterados: formatado.
- `pnpm run build` (Next.js): compilação e tipos ok; `/admin` pré-renderizada
  estaticamente (apenas o fallback no HTML).
- `pnpm run build:vinext` + `vite preview`: `/admin` renderiza no runtime de
  produção; HTML contém só o fallback e `robots` `noindex, nofollow`.
- Teste end-to-end local (Next dev + API simulada em Node reproduzindo o
  contrato da API real, que por sua vez é coberta pelos testes de cargo):
  login com token errado (erro) e certo; criação de 3 convites ignorando linha
  vazia; contagens; seção "criados agora"; busca por nome; filtro por status;
  exclusão com diálogo (sem aviso para pendente, com aviso para confirmado);
  sessão persistindo na navegação; `/confirmacao-rsvp?codigo=NW9DATCP` indo
  direto para a revisão e confirmando presença; sem parâmetro ou com código
  inválido, formulário normal inalterado.

## Dependência de deploy

A exclusão depende do `DELETE /convites/{codigo}` adicionado na `casamento-api`
(commit `f4f2bda` do repositório da API). **É preciso publicar a API no Fly.io
antes de usar a exclusão em produção** — criação e listagem já funcionam com a
versão atualmente publicada.
