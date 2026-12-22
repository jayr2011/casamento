import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { PwaRegistration } from "@/components/PwaRegistration";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://jairmeme.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Casamento Jair & Aimée",
  description:
    "Portal oficial do casamento de Jair & Aimée: nossa história, curiosidades, lista de presentes e confirmação de presença (RSVP).",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Jair & Aimée",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Casamento Jair & Aimée",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Aimée & Jair",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: "/og-image.jpg",
        alt: "Aimée & Jair",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#5a1d22",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://lh3.googleusercontent.com" />
      </head>
      <body className="bg-surface font-body-md text-body-md text-on-surface antialiased min-h-dvh flex flex-col">
        <a href="#conteudo-principal" className="skip-link">
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main
          id="conteudo-principal"
          tabIndex={-1}
          className="flex-1 w-full bg-surface"
        >
          {children}
        </main>
        <SiteFooter />
        <MobileBottomNav />
        <PwaRegistration />
      </body>
    </html>
  );
}
