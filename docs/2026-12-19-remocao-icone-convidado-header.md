# Remoção do ícone de convidado no cabeçalho

**Data:** 2026-12-19

## Resumo

O botão de ícone de convidado (`UserIcon`) foi removido do cabeçalho (`SiteHeader`), e a marca `"Jair & Aimée"` passou a ficar centralizada em telas mobile (`< sm`):

- Removido o import de `UserIcon` e o botão circular que apontava para `/confirmacao-rsvp`.
- Removido o wrapper `div` do lado direito para evitar um item flex vazio no mobile, mantendo o `<Button>` de `"Presentear os Noivos"` diretamente na barra com `hidden sm:inline-flex`.
- Ajustado o alinhamento horizontal para `justify-center sm:justify-between` e o bloco da marca para `items-center sm:items-start`.

## Arquivos alterados

- `components/SiteHeader.tsx` — remove o ícone de convidado e centraliza a marca no mobile.
- `docs/2026-12-19-remocao-icone-convidado-header.md` — registra esta mudança.

## Motivo

Não haverá área de convidado logado no site; o acesso ao RSVP no mobile já está disponível no `MobileBottomNav`, e centralizar a marca no mobile mantém o cabeçalho visualmente equilibrado com a faixa superior da data.
