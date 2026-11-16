"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface QuizOption {
  letter: string;
  label: string;
  isCorrect: boolean;
}

interface QuizQuestion {
  id: number;
  eyebrow: string;
  question: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    eyebrow: "Pergunta #1",
    question: "Qual foi o primeiro jantar oficial do casal em 2025?",
    options: [
      {
        letter: "A",
        label: "Jantar italiano em bistrô cinco estrelas",
        isCorrect: false,
      },
      {
        letter: "B",
        label: "Poke delivery no sofá durante chuva torrencial",
        isCorrect: true,
      },
      {
        letter: "C",
        label: "Churrasco de família no sítio",
        isCorrect: false,
      },
      {
        letter: "D",
        label: "Hambúrguer artesanal no drive-thru",
        isCorrect: false,
      },
    ],
  },
  {
    id: 2,
    eyebrow: "Pergunta #2",
    question: "Como Jair declarou 'Eu te amo' pela primeira vez?",
    options: [
      {
        letter: "A",
        label: "Com fogos de artifício na virada do ano",
        isCorrect: false,
      },
      {
        letter: "B",
        label: "Mandando um carro de som de homenagem",
        isCorrect: false,
      },
      {
        letter: "C",
        label: "Tentando desatar um nó da cesta de piquenique",
        isCorrect: true,
      },
      {
        letter: "D",
        label: "Num bilhete escondido dentro de um livro",
        isCorrect: false,
      },
    ],
  },
  {
    id: 3,
    eyebrow: "Pergunta #3",
    question:
      "Qual o destino escolhido para o roteiro dos sonhos da Lua de Mel?",
    options: [
      { letter: "A", label: "Cabanas de gelo na Noruega", isCorrect: false },
      {
        letter: "B",
        label: "Costa Amalfitana, Positano e Ilha de Capri",
        isCorrect: true,
      },
      { letter: "C", label: "Parques temáticos em Orlando", isCorrect: false },
      { letter: "D", label: "Safári selvagem na Tanzânia", isCorrect: false },
    ],
  },
];

export function CoupleQuiz() {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<QuizOption | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUESTIONS[stepIndex];
  const progressPercent = finished
    ? 100
    : Math.round(((stepIndex + 1) / QUESTIONS.length) * 100);

  function handleAnswer(option: QuizOption) {
    if (selectedOption) return;
    setSelectedOption(option);
    if (option.isCorrect) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (stepIndex + 1 < QUESTIONS.length) {
      setStepIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  }

  function handleRestart() {
    setStepIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  }

  function getResultCopy() {
    if (score === 3) {
      return {
        title: "Pontuação Máxima: 3/3!",
        desc: "Você definitivamente é da família ou o padrinho mais dedicado da história!",
      };
    }
    if (score === 2) {
      return {
        title: "Mandou muito bem: 2/3!",
        desc: "Você conhece Jair & Aimée de verdade, errou apenas por um detalhe mínimo.",
      };
    }
    return {
      title: `Resultado: ${score}/3`,
      desc: "O importante é o carinho! Mas na festa garanta uma conversa longa com os noivos para atualizar as fofocas!",
    };
  }

  const resultCopy = getResultCopy();

  return (
    <Card className="border-0 rounded-3xl p-6 sm:p-12 shadow-[0_8px_32px_-4px_rgba(41,16,12,0.06)] relative overflow-hidden">
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary mb-3">
          <HelpCircle className="h-4 w-4" strokeWidth={1.5} />
          <span>Quiz dos Convidados</span>
        </div>
        <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tight">
          O quanto você conhece Jair &amp; Aimée?
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-2">
          Teste sua afinidade com o casal e veja se você merece um lugar de
          honra na mesa principal!
        </p>

        <Progress
          value={progressPercent}
          className="mt-6"
          indicatorClassName="bg-none bg-primary"
        />
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant mt-2 font-semibold">
          {finished
            ? "Quiz Concluído"
            : `Pergunta ${stepIndex + 1} de ${QUESTIONS.length}`}
        </span>
      </div>

      {!finished ? (
        <div className="flex flex-col space-y-6">
          <div className="text-center sm:text-left">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              {currentQuestion.eyebrow}
            </span>
            <h3 className="font-headline-sm text-headline-sm text-primary mt-1">
              {currentQuestion.question}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedOption?.letter === opt.letter;
              let cardClass =
                "p-5 rounded-xl bg-surface-container hover:bg-surface-container-high transition-all text-left flex items-start gap-4 cursor-pointer";

              if (selectedOption) {
                if (isSelected && opt.isCorrect) {
                  cardClass =
                    "p-5 rounded-xl bg-secondary-container text-on-secondary-fixed font-semibold transition-all text-left flex items-start gap-4";
                } else if (isSelected && !opt.isCorrect) {
                  cardClass =
                    "p-5 rounded-xl bg-error-container text-on-error-container transition-all text-left flex items-start gap-4";
                } else {
                  cardClass =
                    "p-5 rounded-xl bg-surface-container opacity-60 cursor-not-allowed transition-all text-left flex items-start gap-4";
                }
              }

              return (
                <button
                  key={opt.letter}
                  type="button"
                  disabled={Boolean(selectedOption)}
                  onClick={() => handleAnswer(opt)}
                  className={cardClass}
                >
                  <span className="w-7 h-7 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-label-md shrink-0">
                    {opt.letter}
                  </span>
                  <span className="font-body-md text-body-md text-on-surface">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedOption ? (
            <div
              className={`mt-4 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                selectedOption.isCorrect
                  ? "bg-secondary-container/40 text-on-secondary-container"
                  : "bg-error-container/40 text-on-error-container"
              }`}
            >
              <div className="flex items-center gap-2 font-body-sm text-body-sm">
                {selectedOption.isCorrect ? (
                  <CheckCircle2
                    className="h-5 w-5 text-secondary shrink-0"
                    strokeWidth={1.5}
                  />
                ) : (
                  <XCircle
                    className="h-5 w-5 text-error shrink-0"
                    strokeWidth={1.5}
                  />
                )}
                <span>
                  {selectedOption.isCorrect ? (
                    <>
                      <strong>Na mosca!</strong> Você acertou em cheio!
                    </>
                  ) : (
                    <>
                      <strong>Quase!</strong> Mas os noivos vão te perdoar essa
                      gafe.
                    </>
                  )}
                </span>
              </div>
              <Button
                type="button"
                variant="primary"
                size="pill"
                onClick={handleNext}
                className="h-auto px-4 py-1.5 font-label-sm uppercase tracking-wider text-label-sm font-bold self-end sm:self-auto"
              >
                <span>
                  {stepIndex + 1 < QUESTIONS.length
                    ? "Próxima"
                    : "Ver Resultado"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Button>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="flex flex-col items-center text-center py-6 space-y-6">
          <div className="w-20 h-20 rounded-full bg-secondary-container flex items-center justify-center text-secondary shadow-inner">
            <Award className="h-10 w-10" strokeWidth={1.5} />
          </div>
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              Resultado Concluído
            </span>
            <h3 className="font-headline-lg text-headline-lg text-primary mt-1">
              {resultCopy.title}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto mt-2">
              {resultCopy.desc}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              type="button"
              variant="surface"
              size="pill"
              onClick={handleRestart}
              className="h-auto px-6 py-2.5 bg-surface-container text-on-surface hover:bg-surface-container-high shadow-none font-label-md text-label-md"
            >
              Refazer Quiz
            </Button>
            <Button
              asChild
              size="pill"
              className="h-auto px-6 py-2.5 font-label-md text-label-md"
            >
              <Link href="/confirmacao-rsvp">Confirmar Presença (RSVP)</Link>
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
