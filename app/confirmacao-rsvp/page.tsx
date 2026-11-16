import type { Metadata } from "next";
import {
  BadgeCheck,
  Calendar,
  Headset,
  Heart,
  MapPin,
  Shirt,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RsvpForm } from "@/components/RsvpForm";

export const metadata: Metadata = {
  title: "Confirmação de Presença (RSVP) • Casamento Jair & Aimée",
  description:
    "Confirme sua presença no casamento de Jair & Aimée e tire suas dúvidas sobre o grande dia.",
};

const RSVP_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAWO6vgHltj4yrTIsBQ-kRmcFAaaJghqZjtihz1x56qQbMcf8kJEj273a_A9Fq6iHyGJEotkKBDk57CayjGY9cOSZYOXD9zmpNnAGq1oo-hpok9mQS8PEdnPlns1-SOzudrWbYhw4pYLfnpJ8SzZjn54Fjj4_m8DpJgvXqFzCMQwt48GOQfE_6rL9g7zZ6j8pTjigTC0kLG6QP5oETzSab7KKzuPRaUET8hwQ11vDNQ";

const INFO_CARDS = [
  {
    icon: MapPin,
    iconBoxClass: "bg-primary-container/10 text-primary-container",
    eyebrow: "Cerimônia & Recepção",
    title: "Quinta das Flores",
    description:
      "Cerimonial Campestre integrado à natureza, com conforto e espaço climatizado para os convidados.",
  },
  {
    icon: Calendar,
    iconBoxClass: "bg-secondary-container/30 text-secondary",
    eyebrow: "Momento Inesquecível",
    title: "Em Breve",
    description:
      "A data exata será divulgada individualmente a todos os convidados confirmados por WhatsApp e e-mail.",
  },
  {
    icon: Shirt,
    iconBoxClass: "bg-primary-container/10 text-primary-container",
    eyebrow: "Código de Vestimenta",
    title: "Esporte Fino",
    description:
      "Passeio Completo / Esporte Fino elegante. Tons suaves são bem-vindos (reservando o branco para a noiva).",
  },
];

export default function ConfirmacaoRsvpPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Top Ambient Banner & Header */}
      <section className="relative w-full pt-12 pb-16 px-6 lg:px-12 overflow-hidden">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          <div className="inline-flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary mb-4">
            <BadgeCheck className="h-4 w-4 text-secondary" strokeWidth={1.5} />
            <span>Confirmação Oficial</span>
          </div>
          <h1 className="font-headline-display text-headline-display-mobile sm:text-headline-display text-primary tracking-tight mb-4">
            Confirme sua Presença
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Querido(a) convidado(a), sua presença tornará nosso dia ainda mais
            inesquecível. Por favor, confirme com carinho até 30 dias antes do
            evento.
          </p>
          <div className="mt-8 flex items-center gap-3 text-secondary">
            <Separator className="w-12 bg-secondary-fixed-dim" />
            <Heart
              className="h-[18px] w-[18px] fill-secondary text-secondary"
              strokeWidth={1.5}
            />
            <Separator className="w-12 bg-secondary-fixed-dim" />
          </div>
        </div>
      </section>

      {/* Key Information Bento Mosaic */}
      <section className="w-full px-6 lg:px-12 max-w-6xl mx-auto -mt-4 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INFO_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Card
                key={card.title}
                className="rounded-xl p-8 shadow-[0_4px_24px_-4px_rgba(41,16,12,0.05)] relative overflow-hidden transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${card.iconBoxClass} flex items-center justify-center mb-6`}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
                  {card.eyebrow}
                </span>
                <h2 className="font-headline-sm text-headline-sm text-primary mt-1 mb-2">
                  {card.title}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {card.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Editorial Split & Interactive RSVP Form */}
      <section className="w-full px-6 lg:px-12 max-w-6xl mx-auto mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Visual Card & Message (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Card className="p-6 sm:p-8 shadow-[0_4px_24px_rgba(41,16,12,0.04)] relative">
              <div className="relative w-full h-72 sm:h-80 rounded-xl overflow-hidden mb-6 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={RSVP_IMAGE_URL}
                  alt="Jair & Aimée"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-on-primary">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
                    Comemoração Íntima
                  </span>
                  <p className="font-headline-sm text-headline-sm text-on-primary font-medium mt-0.5">
                    Jair &amp; Aimée
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <p className="font-body-md text-body-md text-on-surface-variant italic leading-relaxed">
                  &ldquo;Amar é encontrar na felicidade do outro a sua própria
                  celebração. Estamos preparando cada detalhe com amor e carinho
                  para acolher você.&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-3">
                  <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary">
                    <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-label-lg text-label-lg text-primary">
                      Esperamos por você
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Confirmação individual intransferível
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="bg-surface-container border-none p-6 rounded-xl flex items-start gap-4 shadow-none">
              <Headset
                className="h-6 w-6 text-secondary mt-0.5 shrink-0"
                strokeWidth={1.5}
              />
              <div>
                <h3 className="font-label-lg text-label-lg text-primary mb-1">
                  Dúvidas com o formulário?
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Caso precise de assistência para confirmar ou atualizar
                  acompanhantes, envie uma mensagem direta aos noivos via
                  WhatsApp.
                </p>
              </div>
            </Card>
          </div>

          {/* Right Form (7 cols) */}
          <Card className="lg:col-span-7 p-6 sm:p-10 shadow-[0_12px_36px_-6px_rgba(41,16,12,0.06)] relative">
            <RsvpForm />
          </Card>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="w-full bg-surface-container-low py-16 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="text-center mb-12">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold block mb-2">
              Tire suas dúvidas
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
              Perguntas Frequentes
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mt-2">
              Reunimos aqui as principais informações para você se planejar e
              aproveitar cada instante sem preocupações.
            </p>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
