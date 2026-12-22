# Remoção dos campos opcionais de dados pessoais na API de convites

**Data:** 2026-12-22

## Resumo

A `casamento-api` removeu definitivamente os campos `whatsapp`, `email`,
`restricao_alimentar` e `mensagem` do schema (migration com `DROP COLUMN` no
Supabase) e de todo o código — decisão de produto: esses campos nunca tiveram
interface de preenchimento no site e não teriam uso, já que os noivos possuem os
contatos dos convidados e a restrição alimentar será levantada por outros meios.

**Nenhuma alteração de código foi necessária no frontend**: o tipo `Invite` já
havia sido reduzido aos campos públicos na correção de minimização feita no
mesmo dia (`docs/2026-12-22-minimizacao-dados-confirmacao-rsvp.md`), e o `PUT`
de confirmação já envia apenas `{ "confirmado": true }`. Esta mudança no backend
substitui o mecanismo de atualização parcial criado naquela correção — sem
colunas opcionais, não há o que preservar ou minimizar.

## Arquivos alterados (neste repositório)

- `README.md` — observação de implementação do RSVP atualizada: a API não
  armazena nenhum dado pessoal além do nome oficial do convidado.
- `docs/2026-12-21-integracao-rsvp-api.md` — atualizado para refletir a remoção
  definitiva dos campos (em vez da minimização parcial) e o escopo ajustado.
- `docs/2026-12-22-remocao-campos-opcionais-api.md` — este documento.

As mudanças de código correspondentes estão no repositório `casamento-api`,
documentadas em `docs/2026-12-22-remocao-campos-opcionais.md` de lá.

## Motivo

Minimização estrutural de dados: não se vaza o que não se armazena. Manter as
colunas seria coleta redundante de dados pessoais sem finalidade.

## Verificação

- Frontend inalterado funciona com a API nova em qualquer ordem de deploy: o body
  já é só `{ confirmado: true }` e a resposta da API nunca teve os campos
  consumidos pela interface.
- `cargo test` na `casamento-api`: 18 passaram, 0 falharam, incluindo teste de
  que campos desconhecidos no body são aceitos e ignorados (compatibilidade
  durante rollout).
