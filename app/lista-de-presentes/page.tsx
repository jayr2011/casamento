import type { Metadata } from "next";
import { Gift, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { GiftsCatalog } from "@/components/GiftsCatalog";
import { PixCopyBlock } from "@/components/PixCopyBlock";
import { PixQrCode } from "@/components/PixQrCode";

export const metadata: Metadata = {
  title: "Lista de Presentes • Casamento Jair & Aimée",
  description:
    "Lista de presentes oficial e cotas de lua de mel para o casamento de Jair & Aimée.",
};

export default function ListaDePresentesPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Top Editorial Intro & Champagne Flourish */}
      <section className="relative w-full overflow-hidden bg-surface-container-low py-16 lg:py-24">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-secondary-container/40 blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 -bottom-20 w-80 h-80 rounded-full bg-primary-fixed/20 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary mb-4">
                <Gift className="h-4 w-4 text-secondary" strokeWidth={1.5} />
                <span>Lista de Presentes Oficial</span>
              </div>
              <h1 className="font-headline-display text-headline-display-mobile sm:text-headline-display text-primary tracking-tight mb-5">
                Presentes &amp; Cotas de Lua de Mel
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                Sua presença é nosso maior presente! Se desejar nos agraciar,
                criamos cotas simbólicas para nossa nova casa e experiências
                inesquecíveis da nossa lua de mel pela Costa Amalfitana.
              </p>
            </div>

            <Card className="flex items-center gap-6 p-6 self-start lg:self-auto">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
                  Cotas Realizadas
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="font-headline-md text-headline-md text-primary font-bold">
                    28
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    / 44
                  </span>
                </div>
              </div>
              <Separator
                orientation="vertical"
                className="h-10 bg-surface-container-high"
              />
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
                  Sonho da Viagem
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="font-headline-md text-headline-md text-secondary font-bold">
                    64%
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    arrecadado
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Interactive Catalog & Modal */}
      <GiftsCatalog />

      {/* Special Spotlight: PIX Direto Card */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 pb-20 w-full">
        <div className="relative rounded-3xl overflow-hidden bg-primary text-on-primary shadow-2xl p-8 lg:p-14">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />
          <div className="absolute left-1/4 -top-24 w-72 h-72 rounded-full bg-on-primary/5 blur-2xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary-fixed mb-4">
                <Zap className="h-4 w-4" strokeWidth={1.5} />
                <span>Sem taxas intermediárias</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-primary mb-4 leading-tight">
                Prefere presentear com qualquer valor via PIX direto?
              </h2>
              <p className="font-body-lg text-body-lg text-surface-container-high/90 mb-8 leading-relaxed">
                Se preferir definir um valor livre com carinho para nossa
                caixinha de casamento, você pode transferir com facilidade
                instantânea diretamente para nossa conta conjunta.
              </p>

              <PixCopyBlock variant="dark" />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-lg pt-4">
                <div className="p-3 rounded-lg bg-surface-container-lowest/5">
                  <span className="block font-label-sm text-label-sm text-secondary-fixed">
                    Favorecidos
                  </span>
                  <strong className="font-body-sm text-body-sm text-on-primary">
                    Jair &amp; Aimée
                  </strong>
                </div>
                <div className="p-3 rounded-lg bg-surface-container-lowest/5">
                  <span className="block font-label-sm text-label-sm text-secondary-fixed">
                    Instituição
                  </span>
                  <strong className="font-body-sm text-body-sm text-on-primary">
                    Banco Inter (077)
                  </strong>
                </div>
                <div className="p-3 rounded-lg bg-surface-container-lowest/5">
                  <span className="block font-label-sm text-label-sm text-secondary-fixed">
                    Tipo de Chave
                  </span>
                  <strong className="font-body-sm text-body-sm text-on-primary">
                    E-mail
                  </strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <Card className="p-6 shadow-2xl flex flex-col items-center max-w-xs w-full text-center border-none">
                <div className="w-full flex justify-between items-center mb-4 text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                  <span>QR Code Dinâmico</span>
                  <span className="inline-flex items-center gap-1 text-secondary font-semibold">
                    <span className="w-2 h-2 rounded-full bg-secondary" /> Ativo
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low mb-4 w-48 h-48 flex items-center justify-center">
                  <PixQrCode size={168} title="QR Code PIX Dinâmico" />
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-1">
                  Abra o app do seu banco e aponte a câmera para o código.
                </p>
                <span className="font-label-sm text-label-sm font-semibold text-secondary uppercase tracking-widest">
                  Identificação Instantânea
                </span>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
