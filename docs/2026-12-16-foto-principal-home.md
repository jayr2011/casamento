# Foto principal da home atualizada para imagem do Supabase

**Data:** 2026-12-16

## Resumo

Substituída a foto de destaque (hero) da página inicial pela foto
`primeira-vez-afluar.PNG`, hospedada no bucket público `fotos-casal` do
Supabase Storage do projeto `casamento-memejair`. A imagem é referenciada
diretamente pela URL pública do Supabase, sem download ou cópia local.

## Arquivos alterados

- `app/page.tsx` — constante `HERO_IMAGE_URL` passou a apontar para
  `https://kteasxmauipqfossqfoq.supabase.co/storage/v1/object/public/fotos-casal/primeira-vez-afluar.PNG`
  (antes apontava para uma imagem temporária do Googleusercontent).
- `docs/2026-12-16-foto-principal-home.md` — este arquivo.

## Motivo

Usar uma foto real do casal na página inicial do site, servida a partir
do Supabase Storage, substituindo a imagem temporária de placeholder.
