import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RsvpForm } from "@/components/RsvpForm";

export const metadata: Metadata = {
  title: "Confirmação de Presença (RSVP) • Jair & Aimée",
  description:
    "Confirme sua presença no casamento de Jair & Aimée e tire suas dúvidas sobre o grande dia.",
};

const RSVP_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAWO6vgHltj4yrTIsBQ-kRmcFAaaJghqZjtihz1x56qQbMcf8kJEj273a_A9Fq6iHyGJEotkKBDk57CayjGY9cOSZYOXD9zmpNnAGq1oo-hpok9mQS8PEdnPlns1-SOzudrWbYhw4pYLfnpJ8SzZjn54Fjj4_m8DpJgvXqFzCMQwt48GOQfE_6rL9g7zZ6j8pTjigTC0kLG6QP5oETzSab7KKzuPRaUET8hwQ11vDNQ";

const INFO_CARDS = [
  {
    eyebrow: "Cerimônia & Recepção",
    title: "Quinta das Flores",
    description:
      "Cerimonial Campestre integrado à natureza, com conforto e espaço climatizado para os convidados.",
  },
  {
    eyebrow: "Momento Inesquecível",
    title: "22 de Fevereiro de 2027",
    description: "Segunda-feira, às 16h00 — reserve este dia especial para celebrar conosco.",
  },
  {
    eyebrow: "Código de Vestimenta",
    title: "Esporte Fino",
    description:
      "Passeio Completo / Esporte Fino elegante. Tons suaves são bem-vindos (reservando o branco para a noiva).",
  },
];

export default function ConfirmacaoRsvpPage() {
  return (
    <div className="flex flex-col w-full">
      <section className="relative w-full pt-10 pb-10 sm:pt-12 sm:pb-12 px-6 lg:px-12 overflow-hidden">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          <span className="inline-flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary mb-4">
            Confirmação Oficial
          </span>
          <h1 className="font-headline-display text-headline-display-mobile sm:text-headline-display text-primary tracking-tight mb-4">
            Confirme sua Presença
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Querido(a) convidado(a), sua presença tornará nosso dia ainda mais inesquecível. Por
            favor, confirme com carinho até um dia antes do evento (21 de Fevereiro de 2027).
          </p>
          <div className="mt-8 flex items-center gap-3 text-secondary">
            <Separator className="w-12 bg-secondary-fixed-dim" />
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <Separator className="w-12 bg-secondary-fixed-dim" />
          </div>
        </div>
      </section>

      <section className="w-full px-6 lg:px-12 max-w-3xl mx-auto mb-16 sm:mb-20">
        <Card className="relative overflow-hidden rounded-2xl border border-primary/15 bg-surface-container-lowest p-7 sm:p-12 shadow-[0_20px_50px_-12px_rgba(62,7,15,0.12)] ring-1 ring-secondary-fixed-dim/40">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-primary via-secondary to-primary"
          />
          <RsvpForm />
        </Card>

        <Card className="mt-5 bg-surface-container/90 border border-outline-variant/25 px-6 py-4 rounded-xl shadow-none text-center sm:text-left sm:flex sm:items-center sm:justify-between sm:gap-6">
          <h3 className="font-label-lg text-label-lg text-primary shrink-0 mb-1 sm:mb-0">
            Dúvidas com o formulário?
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Caso precise de assistência para confirmar ou atualizar sua presença, envie uma mensagem
            direta aos noivos via WhatsApp.
          </p>
        </Card>
      </section>

      <section className="w-full px-6 lg:px-12 max-w-6xl mx-auto mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INFO_CARDS.map((card) => (
            <Card
              key={card.title}
              className="rounded-xl p-8 shadow-[0_4px_24px_-4px_rgba(41,16,12,0.05)] relative overflow-hidden transition-all duration-300 hover:-translate-y-1"
            >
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
          ))}
        </div>
      </section>

      <section className="w-full px-6 lg:px-12 max-w-6xl mx-auto mb-20">
        <Card className="p-6 sm:p-8 shadow-[0_4px_24px_rgba(41,16,12,0.04)] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <div className="relative w-full h-72 sm:h-80 rounded-xl overflow-hidden shadow-sm">
                <img
                  src={RSVP_IMAGE_URL}
                  alt="Jair & Aimée"
                  width={600}
                  height={640}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-on-primary">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
                    Comemoração Íntima
                  </span>
                  <p className="font-headline-sm text-headline-sm text-on-primary font-medium mt-0.5">
                    Jair &amp; Aimée
                  </p>
                </div>
              </div>
            </div>
            <div className="md:col-span-7 space-y-5">
              <p className="font-body-lg text-body-lg text-on-surface-variant italic leading-relaxed">
                &ldquo;Amar é encontrar na felicidade do outro a sua própria celebração. Estamos
                preparando cada detalhe com amor e carinho para acolher você.&rdquo;
              </p>
              <div className="pt-2">
                <p className="font-headline-sm text-headline-sm text-primary">Esperamos por você</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Confirmação individual intransferível
                </p>
              </div>
            </div>
          </div>
        </Card>
      </section>

      <section className="w-full bg-surface-container-low py-16 px-6 lg:px-12 defer-render-section">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="text-center mb-12">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold block mb-2">
              Tire suas dúvidas
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
              Perguntas Frequentes
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mt-2">
              Reunimos aqui as principais informações para você se planejar e aproveitar cada
              instante sem preocupações.
            </p>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
