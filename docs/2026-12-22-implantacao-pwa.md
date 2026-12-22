# Implantação de PWA (Progressive Web App)

**Data:** 2026-12-22

## Resumo

Foi implantado o suporte completo a PWA utilizando a abordagem nativa (zero dependências extras), garantindo compatibilidade simultânea com `next@16.5.3` (Turbopack) e `vinext@1.4.9` (Vite 8 + Cloudflare Workers):

- **Manifesto web (`app/manifest.ts`)**: gera `/manifest.webmanifest` com `id: "/"`, `name: "Casamento Jair & Aimée"`, `short_name: "Jair & Aimée"`, `display: "standalone"`, `background_color: "#fcf9f0"`, `theme_color: "#5a1d22"`, ícones separados para `any` e `maskable` (`192×192` e `512×512`), atalhos rápidos (`Confirmar Presença` → `/confirmacao-rsvp` e `Lista de Presentes` → `/lista-de-presentes`) e screenshots reais para *Richer Install UI* no Android e Desktop.
- **Ícones e screenshots em `public/`**: gerados `public/icon-192.png` (`192×192`, cantos transparentes), `public/icon-maskable-192.png` (`192×192`, fundo sólido `#FCF8EE` e *safe zone* de 80%), `public/icon-maskable-512.png` (`512×512`, fundo sólido `#FCF8EE` e *safe zone* de 80%), `public/screenshots/pwa-mobile.png` (`780×1688`, `narrow`) e `public/screenshots/pwa-desktop.png` (`1280×720`, `wide`).
- **Service Worker (`public/sw.js`)**: implementado sem plugins de bundler, com pré-cache de `/offline` e ícones essenciais, `Cache-First` para `/_next/static/*`, `Stale-While-Revalidate` para ícones e screenshots locais, `Network-First` com timeout de 3 segundos para navegações HTML (fallback para cache ou `/offline`) e bypass total para métodos não-`GET`, origens externas (incluindo `casamento-api.fly.dev`), requisições RSC (`RSC: 1`, `?_rsc=`, `Next-Router-Prefetch`, `Next-Router-Segment-Prefetch`, `Next-Action`, `X-Rsc-Action`), `/__vinext/*`, `/api/*`, `/sw.js` e `/manifest.webmanifest`.
- **Headers de cache e segurança (`next.config.ts`)**: configurados `Content-Type: application/javascript; charset=utf-8`, `Cache-Control: no-cache, no-store, must-revalidate`, `Content-Security-Policy: default-src 'self'; script-src 'self'` e `X-Content-Type-Options: nosniff` para `/sw.js`.
- **Registro e instalação (`components/PwaRegistration.tsx` e `components/PwaInstallButton.tsx`)**: o Service Worker é registrado apenas em produção com `scope: "/"` e `updateViaCache: "none"`. O evento `beforeinstallprompt` não é interceptado (`event.preventDefault()` foi removido), permitindo que navegadores Android/Desktop Chromium exibam o banner/aviso nativo de instalação por conta própria. No iOS/iPadOS (fora do modo `standalone`), um **bottom sheet no estilo Apple Liquid Glass** (`.liquid-glass-sheet`) abre automaticamente após `1,5s` com o passo a passo (*Compartilhar → Adicionar à Tela de Início → Adicionar*) e aviso para abrir no Safari quando acessado via WhatsApp/Instagram; ao fechar, o aviso respeita cooldown de **7 dias** em `localStorage`. O botão discreto **"Instalar App"** permanece no rodapé (`components/SiteFooter.tsx`) apenas em iOS/iPadOS para reabrir o sheet manualmente a qualquer momento.
- **Página offline (`app/offline/page.tsx` e `components/OfflineRetryButton.tsx`)**: rota estática no visual *Velvet & Vow* informando ausência de conexão, reforçando que o RSVP exige internet, oferecendo botão para tentar novamente e exibindo o resumo estático de data, local e traje.
- **Metadados e barra de status (`app/layout.tsx`)**: adicionada configuração `appleWebApp` (`capable: true`, `statusBarStyle: "black-translucent"`, `title: "Jair & Aimée"`) e sincronizado `viewport.themeColor` para `#5a1d22` (mesma cor da faixa superior de `SiteHeader`).

Web Push ficou fora de escopo nesta implantação.

## Arquivos alterados

- `app/manifest.ts` — manifesto web tipado com `MetadataRoute.Manifest`.
- `app/offline/page.tsx` — página estática de fallback offline com informações essenciais do casamento.
- `app/layout.tsx` — metadados `appleWebApp`, `viewport.themeColor: "#5a1d22"` e montagem de `PwaRegistration`.
- `components/PwaRegistration.tsx` — registro client-side do Service Worker em produção.
- `app/globals.css` — estilos e animações do bottom sheet no estilo Apple Liquid Glass (`.liquid-glass-sheet`, `.liquid-glass-sheet-overlay` e `.liquid-glass-sheet-panel`), com suporte a `prefers-reduced-motion`, `prefers-reduced-transparency` e `forced-colors`.
- `components/PwaInstallButton.tsx` — libera `beforeinstallprompt` para o banner nativo do navegador, mantém o botão manual no rodapé apenas para iOS/iPadOS e exibe automaticamente o bottom sheet Liquid Glass (atraso de `1,5s`, cooldown de 7 dias em `localStorage` e nota sobre WhatsApp/Instagram).
- `components/OfflineRetryButton.tsx` — botão cliente para recarregar a página na tela offline.
- `components/SiteFooter.tsx` — exibição discreta do botão `PwaInstallButton` no rodapé.
- `next.config.ts` — headers de cache e segurança para `/sw.js` e remoção de comentário placeholder.
- `public/sw.js` — Service Worker nativo com estratégias seguras para App Router e API externa.
- `public/icon-192.png` — ícone `192×192` com transparência (`purpose: "any"`).
- `public/icon-maskable-192.png` — ícone adaptativo `192×192` (`purpose: "maskable"`).
- `public/icon-maskable-512.png` — ícone adaptativo `512×512` (`purpose: "maskable"`).
- `public/screenshots/pwa-mobile.png` — screenshot real mobile `780×1688` da página inicial.
- `public/screenshots/pwa-desktop.png` — screenshot real desktop `1280×720` da página inicial.
- `docs/2026-12-22-implantacao-pwa.md` — registra esta mudança.

## Motivo

Permitir que os convidados instalem o portal do casamento na tela inicial em Android, iOS e Desktop com identidade visual consistente, acesso rápido a RSVP e lista de presentes, atualização imediata quando online e consulta das informações essenciais mesmo sem sinal, sem introduzir conflitos entre Turbopack (`next`) e Vite 8 (`vinext`/Cloudflare Workers).
