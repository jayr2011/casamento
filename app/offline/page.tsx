import type { Metadata } from "next";
import Link from "next/link";
import { WifiSlashIcon } from "@phosphor-icons/react/dist/ssr";
import { OfflineRetryButton } from "@/components/OfflineRetryButton";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Sem conexão | Casamento Jair & Aimée",
  description: "Informações essenciais do casamento disponíveis offline.",
  robots: { index: false, follow: false },
};

const ESSENTIAL_INFO = [
  {
    label: "Quando",
    title: "22 de Fevereiro de 2027",
    description:
      "Segunda-feira, às 16h00 (início pontual da cerimônia ao pôr do sol).",
  },
  {
    label: "Onde",
    title: "Quinta das Flores",
    description:
      "Cerimonial Campestre • Salão Nobre dos Jardins, Belém - PA.",
  },
  {
    label: "Traje Sugerido",
    title: "Passeio Completo",
    description:
      "Elegante e confortável para celebrar em ambiente ajardinado.",
  },
];

export default function OfflinePage() {
  return (
    <div className="w-full py-space-xl bg-surface">
      <div className="max-w-300 mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-xl">
        <Card className="bg-surface-container-low rounded-3xl p-space-lg md:p-space-xl shadow-sm border border-outline-variant/30 flex flex-col items-center text-center">
          <div className="h-14 w-14 rounded-full bg-primary-container/10 text-primary-container flex items-center justify-center mb-space-md">
            <WifiSlashIcon className="h-7 w-7" weight="regular" aria-hidden="true" />
          </div>

          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold mb-space-xs">
            Modo Offline
          </span>

          <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary font-semibold tracking-tight mb-space-sm">
            Você está sem conexão
          </h1>

          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl leading-relaxed mb-space-lg">
            Esta página ainda não está disponível sem internet. A consulta e a
            confirmação de presença (RSVP) exigem conexão ativa, mas você pode
            conferir abaixo os detalhes principais do nosso grande dia.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-space-md">
            <OfflineRetryButton />
            <Button asChild variant="surface" size="pill">
              <Link href="/">Voltar ao início</Link>
            </Button>
          </div>
        </Card>

        <section aria-label="Informações essenciais do grande dia">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            {ESSENTIAL_INFO.map(({ label, title, description }) => (
              <Card
                key={label}
                className="bg-surface-container-low rounded-2xl p-space-lg shadow-sm border border-outline-variant/30 flex flex-col"
              >
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                  {label}
                </span>
                <h2 className="font-headline-sm text-headline-sm text-primary font-semibold mt-1">
                  {title}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {description}
                </p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
