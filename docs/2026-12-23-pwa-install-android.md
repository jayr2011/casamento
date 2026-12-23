# Botão de instalar o PWA também no Android

**Data:** 2026-12-23

## Resumo

O componente `PwaInstallButton` deixou de ser exclusivo do iOS e passou a ser genérico por plataforma:

- **iOS:** mantém o botão "Instalar App" e a folha com instruções manuais (Compartilhar → Adicionar à Tela de Início).
- **Android:** captura o evento `beforeinstallprompt`. Quando o navegador permite a instalação, o botão "Instalar App" aparece e chama o diálogo nativo de instalação (`prompt()`).
- **Abertura automática:** em ambas as plataformas, uma folha abre sozinha após 1,5 s, respeitando o cooldown de 7 dias. No Android a folha traz o botão "Instalar agora", que dispara o prompt nativo, já que os navegadores exigem um toque do usuário para instalar.
- O botão some quando o app já está instalado ou aberto em modo standalone (`appinstalled`).
- Se o navegador Android não disparar `beforeinstallprompt`, o botão permanece oculto.

## Arquivos alterados

- `components/PwaInstallButton.tsx`
- `docs/2026-12-23-pwa-install-android.md`

## Motivo

Permitir que usuários Android também instalem o site do casamento como aplicativo, com um componente único para as duas plataformas. A chave de cooldown no `localStorage` passou a ser `pwa-install-dismissed-at` (compartilhada entre plataformas).
