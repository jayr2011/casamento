import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Casamento Jair & Aimée",
    short_name: "Jair & Aimée",
    description:
      "Portal oficial do casamento de Jair & Aimée: nossa história, curiosidades, lista de presentes e confirmação de presença (RSVP).",
    start_url: "/",
    scope: "/",
    lang: "pt-BR",
    dir: "ltr",
    display: "standalone",
    background_color: "#fcf9f0",
    theme_color: "#5a1d22",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Confirmar Presença",
        short_name: "RSVP",
        description: "Confirme sua presença no casamento",
        url: "/confirmacao-rsvp",
        icons: [
          {
            src: "/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
        ],
      },
      {
        name: "Lista de Presentes",
        short_name: "Presentes",
        description: "Veja a lista de presentes e chave PIX",
        url: "/lista-de-presentes",
        icons: [
          {
            src: "/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
        ],
      },
    ],
    screenshots: [
      {
        src: "/screenshots/pwa-mobile.png",
        sizes: "780x1688",
        type: "image/png",
        form_factor: "narrow",
        label: "Portal do Casamento Jair & Aimée no celular",
      },
      {
        src: "/screenshots/pwa-desktop.png",
        sizes: "1280x720",
        type: "image/png",
        form_factor: "wide",
        label: "Portal do Casamento Jair & Aimée no computador",
      },
    ],
  };
}
