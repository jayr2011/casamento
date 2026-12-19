"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const MILESTONES = [
  {
    id: "m1",
    date: "24 de Novembro de 2025",
    title: "O Primeiro Encontro",
    description:
      "Saímos para comer poke. Bastou meia hora de conversa para ambos perceberem que aquela noite era o começo de tudo o que sempre buscaram.",
    noteLabel: "Marco Inicial",
    noteText: "“Foi o poke mais longo e gostoso da história.”",
  },
  {
    id: "m2",
    date: "29 de Novembro de 2025",
    title: "O Primeiro Beijo",
    description:
      "No Mercado de São Braz. Cercados por cores, música e atmosfera acolhedora, selamos o início inesquecível da nossa jornada a dois.",
    noteLabel: "Coração Acelerado",
    noteText: "“O mercado histórico virou testemunha da nossa história.”",
  },
  {
    id: "m3",
    date: "01 de Fevereiro de 2027",
    title: "O Noivado",
    description:
      "O pedido de casamento emocionante, planejado em segredo e respondido com lágrimas doces. A certeza definitiva do para sempre.",
    noteLabel: "O Grande ‘Sim’",
    noteText: "“Entre flores e olhares, nossa promessa eterna.”",
  },
  {
    id: "m4",
    date: "22 de Fevereiro de 2027",
    title: "O Grande Dia",
    description:
      "A celebração cercada pelas pessoas que mais amamos na vida, festejando a união perante Deus e família.",
    noteLabel: "Capítulo Futuro",
    noteText: "“A festa de nossas vidas está quase chegando.”",
  },
];

export function StoryTimeline() {
  const [isReversed, setIsReversed] = useState(false);

  const items = isReversed ? MILESTONES.toReversed() : MILESTONES;

  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-12 flex flex-col items-center">
      <div className="text-center max-w-xl mb-12">
        <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tight mb-3">
          Linha do Tempo
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6">
          Os capítulos marcantes que nos conduziram até o altar.
        </p>
        <Button
          type="button"
          variant="icon"
          size="pill"
          onClick={() => setIsReversed((prev) => !prev)}
          className="text-secondary font-label-sm text-label-sm uppercase tracking-wider px-4 py-2 h-auto"
        >
          <span>{isReversed ? "Ordem Cronológica" : "Inverter Ordem"}</span>
        </Button>
      </div>

      <div className="relative w-full">
        <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-surface-container-high md:-translate-x-1/2" />
        <div className="space-y-12">
          {items.map((item, idx) => {
            const isLeftAligned = idx % 2 === 0;

            const contentBlock = (
              <>
                <span className="font-label-sm text-label-sm uppercase tracking-widest font-semibold text-primary block mb-2">
                  {item.date}
                </span>
                <h3 className="font-headline-md text-headline-md text-primary mb-2">
                  {item.title}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {item.description}
                </p>
              </>
            );

            const noteCard = (alignRight = false) => (
              <Card
                className={`p-4 rounded-xl border-0 shadow-sm max-w-xs ${
                  alignRight ? "ml-auto" : ""
                }`}
              >
                <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold block mb-1">
                  {item.noteLabel}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant italic">
                  {item.noteText}
                </span>
              </Card>
            );

            return (
              <div
                key={item.id}
                className="relative flex flex-col md:flex-row items-start md:items-center"
              >
                <div className="absolute left-6 md:left-1/2 top-1 md:top-auto -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-sm z-10" />
                {isLeftAligned ? (
                  <>
                    <div className="md:w-1/2 md:pr-12 md:text-right pl-16 md:pl-0">
                      {contentBlock}
                    </div>
                    <div className="md:w-1/2 md:pl-12 hidden md:block">
                      {noteCard(false)}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="md:w-1/2 md:pr-12 md:text-right hidden md:block">
                      {noteCard(true)}
                    </div>
                    <div className="md:w-1/2 md:pl-12 pl-16">
                      {contentBlock}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
