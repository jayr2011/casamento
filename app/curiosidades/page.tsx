import type { Metadata } from "next";
import { CoupleQuiz } from "@/components/CoupleQuiz";
import { CuriositiesTabs } from "@/components/CuriositiesTabs";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Curiosidades dos Noivos • Jair & Aimée",
  description: "Segredos, manias cotidianas, bastidores e quiz interativo de Jair & Aimée.",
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
            Coisas engraçadas, manias cotidianas e detalhes que só quem convive de perto conhece
            bem. Uma viagem íntima pelo nosso universo a dois.
          </p>
        </div>

        {/* STATS ACCENT BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {STATS.map((stat) => (
            <Card
              key={stat.label}
              className="bg-surface-container border-0 p-6 rounded-xl flex flex-col items-center text-center shadow-sm"
            >
              <span className="font-headline-md text-headline-md text-primary">{stat.value}</span>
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

      {/* INTERACTIVE QUIZ SECTION */}
      <section className="w-full max-w-5xl mx-auto px-6 lg:px-12 py-16 defer-render-section">
        <CoupleQuiz />
      </section>
    </div>
  );
}
