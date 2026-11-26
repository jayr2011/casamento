import type { Metadata } from "next";
import Link from "next/link";
import { CoupleQuiz } from "@/components/CoupleQuiz";
import { CuriositiesTabs } from "@/components/CuriositiesTabs";
import { MomentsCarousel } from "@/components/MomentsCarousel";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Curiosidades dos Noivos • Casamento Jair & Aimée",
  description:
    "Segredos, manias cotidianas, bastidores e quiz interativo de Jair & Aimée.",
};

const STATS = [
  { value: "1.428", label: "Bowls de Poke Divididos" },
  { value: "94%", label: "Acertaram quem disse 'Eu Te Amo'" },
  { value: "+35 min", label: "Média de 'Atraso Fashion'" },
  { value: "12.450 km", label: "Rumo à Costa Amalfitana" },
];

export default function CuriosidadesPage() {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION HEADER & EDITORIAL HERO INTRO */}
      <section className="relative w-full max-w-7xl mx-auto px-5 lg:px-12 pt-12 pb-16">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <h1 className="font-headline-display text-headline-display-mobile sm:text-headline-display text-primary tracking-tight mb-4">
            Curiosidades dos Noivos
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            Coisas engraçadas, manias cotidianas e detalhes que só quem convive
            de perto conhece bem. Uma viagem íntima pelo nosso universo a dois.
          </p>
        </div>

        {/* STATS ACCENT BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {STATS.map((stat) => (
            <Card
              key={stat.label}
              className="bg-surface-container border-0 p-6 rounded-xl flex flex-col items-center text-center shadow-sm"
            >
              <span className="font-headline-md text-headline-md text-primary">
                {stat.value}
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary mt-1">
                {stat.label}
              </span>
            </Card>
          ))}
        </div>
      </section>

      {/* INTERACTIVE CURIO TABS */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-10">
        <CuriositiesTabs />
      </section>

      {/* PHOTO CAROUSEL: MOMENTOS DESCONTRAÍDOS */}
      <section className="w-full bg-surface-container-low py-16 my-8 defer-render-section">
        <MomentsCarousel />
      </section>

      {/* INTERACTIVE QUIZ SECTION */}
      <section className="w-full max-w-5xl mx-auto px-6 lg:px-12 py-16 defer-render-section">
        <CoupleQuiz />
      </section>

      {/* BOTTOM CALLOUT BANNER */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 pb-16 defer-render-section">
        <Card className="bg-primary text-on-primary border-0 rounded-3xl p-8 lg:p-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed-dim font-bold">
              Faça parte dessa história
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">
              Tem alguma memória engraçada com a gente?
            </h2>
            <p className="font-body-md text-body-md text-inverse-on-surface/80">
              Nosso álbum de recados digitais está aberto. Escreva seu momento
              favorito ou deixe uma mensagem carinhosa para aquecer nossos
              corações.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
            <Button
              asChild
              variant="icon"
              size="pill"
              className="px-8 py-3.5 h-auto text-primary hover:bg-surface-bright shadow-md text-center"
            >
              <Link href="/confirmacao-rsvp">Deixar Meu Recado</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="pill"
              className="px-8 py-3.5 h-auto bg-transparent text-on-primary border-surface-dim hover:bg-surface-container-lowest/10 hover:text-on-primary text-center"
            >
              <Link href="/lista-de-presentes">Ver Presentes</Link>
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
}
