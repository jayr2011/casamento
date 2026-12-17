import type { Metadata } from "next";
import Link from "next/link";
import { StoryCarousel } from "@/components/StoryCarousel";
import { StoryTimeline } from "@/components/StoryTimeline";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Nossa História • Casamento Jair & Aimée",
  description:
    "Conheça a história e a linha do tempo de Jair & Aimée.",
};

const HANDS_PHOTO_URL =
  "https://kteasxmauipqfossqfoq.supabase.co/storage/v1/object/public/fotos-casal/procelana.jpg";

export default function NossaHistoriaPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Top Intimate Hero Banner with Bleed */}
      <section className="relative w-full overflow-hidden bg-surface-container-low py-16 lg:py-24">
        <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#bfb065_1px,transparent_1px)] bg-size-[24px_24px]" />
        <div className="relative max-w-6xl mx-auto px-5 lg:px-12 flex flex-col items-center text-center">
          <span className="font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary mb-4">
            Nossa Jornada • 2025 - Para Sempre
          </span>
          <h1 className="font-headline-display text-headline-display-mobile sm:text-headline-display text-primary max-w-4xl tracking-tight mb-4">
            Jair &amp; Aimée
          </h1>
          <p className="font-headline-sm text-headline-sm italic text-secondary max-w-2xl font-light mb-8">
            &ldquo;O amor não se vê com os olhos, mas com o coração.&rdquo;
          </p>
        </div>
      </section>

      {/* Editorial Photo Carousel Section */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 -mt-6 lg:-mt-10 z-10">
        <StoryCarousel />
      </section>

      {/* Narrative Section: Como Nos Conhecemos */}
      <section className="w-full max-w-6xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold mb-3">
              Nossa Origem
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tight mb-6">
              Como Nos Conhecemos
            </h2>
            <Card className="p-8 rounded-xl bg-surface-container-low border-0 shadow-sm mb-8">
              <p className="font-headline-sm text-headline-sm italic text-on-surface leading-relaxed">
                Não foi coincidência; parecia que nossas risadas já se conheciam
                de outras vidas.
              </p>
              <Separator className="my-4 bg-outline-variant/20" />
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md font-semibold text-primary">
                  Aimée &amp; Jair
                </span>
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                  Novembro 2025
                </span>
              </div>
            </Card>
            <div className="rounded-xl overflow-hidden shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HANDS_PHOTO_URL}
                alt="Jair e Aimée de mãos dadas à mesa"
                width={600}
                height={432}
                loading="lazy"
                decoding="async"
                className="w-full h-72 object-cover"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-on-surface-variant font-body-lg text-body-lg leading-relaxed">
            <p className="first-letter:font-headline-display first-letter:text-5xl first-letter:text-primary-container first-letter:float-left first-letter:mr-3 first-letter:font-bold">
              Tudo começou com um convite despretensioso para comer poke em uma
              noite. O plano inicial era uma refeição rápida após
              um dia atarefado, mas assim que nos sentamos à mesa, o relógio
              pareceu parar. O que seria uma hora transformou-se em conversas
              intermináveis sobre músicas favoritas, sonhos de infância e
              perspectivas sobre o mundo.
            </p>
            <p>
              O entrosamento foi imediato e desconcertante pela facilidade. Não
              havia constrangimentos, pausas forçadas ou filtros: ríamos como
              velhos amigos que finalmente se reencontraram. A sintonia entre o
              Jair — muito engraçado e carinhoso — e a
              Aimée — vibrante, intensa e dona de um sorriso radiante — tornou
              claro que aquele encontro marcaria nossas vidas para sempre.
            </p>
            <p>
              Nos dias que se seguiram, a presença um do outro tornou-se
              essencial. Veio o primeiro beijo no Mercado de São Braz,
              embalado pelos sabores e pela boemia do lugar. Vieram os passeios
              no fim de tarde, as viagens espontâneas de final de semana onde
              cantávamos alto na estrada, as receitas testadas juntos (nem todas
              com sucesso!) e a construção diária de uma cumplicidade
              inabalável.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Vertical Timeline Section */}
      <section className="w-full bg-surface-container-low py-20 lg:py-28 defer-render-section">
        <StoryTimeline />
      </section>

      {/* Final Call to Action Section */}
      <section className="w-full bg-primary-container text-on-primary py-20 lg:py-24 defer-render-section">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight mb-4 text-on-primary">
            Faça Parte do Próximo Capítulo
          </h2>
          <p className="font-body-lg text-body-lg text-on-primary/80 max-w-xl mb-10">
            A nossa história só faz sentido com a presença de quem sempre torceu
            pelo nosso amor. Descubra nossas curiosidades ou confirme sua
            presença com antecedência.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            {[
              { href: "/confirmacao-rsvp", label: "Confirmar Presença (RSVP)" },
              { href: "/curiosidades", label: "Ver Curiosidades do Casal" },
            ].map(({ href, label }) => (
              <Button
                key={href}
                asChild
                variant="secondary"
                size="pill"
                className="w-full sm:w-auto px-8 py-3.5 h-auto tracking-wider uppercase shadow-md"
              >
                <Link href={href}>{label}</Link>
              </Button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
