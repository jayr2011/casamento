"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircleIcon, ClockIcon, XCircleIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const RESULTADOS = {
  sucesso: {
    Icone: CheckCircleIcon,
    titulo: "Presente recebido de coração!",
    mensagem:
      "Seu pagamento foi aprovado. Muito obrigado pelo carinho — seu presente e seu recado significam o mundo para nós.",
    corIcone: "text-secondary",
  },
  pendente: {
    Icone: ClockIcon,
    titulo: "Pagamento em processamento",
    mensagem:
      "Recebemos sua intenção de presente! Assim que o pagamento for confirmado, registramos tudo por aqui. Se pagou com PIX ou boleto, a compensação pode levar algum tempo.",
    corIcone: "text-tertiary",
  },
  falha: {
    Icone: XCircleIcon,
    titulo: "Não foi possível concluir o pagamento",
    mensagem:
      "Algo não saiu como esperado e o pagamento não foi aprovado. Você pode tentar novamente com outro meio de pagamento.",
    corIcone: "text-error",
  },
} as const;

type Resultado = keyof typeof RESULTADOS;

export function ObrigadoContent() {
  const searchParams = useSearchParams();
  const parametro = searchParams.get("resultado");
  const resultado: Resultado =
    parametro === "sucesso" || parametro === "pendente" || parametro === "falha"
      ? parametro
      : "sucesso";
  const { Icone, titulo, mensagem, corIcone } = RESULTADOS[resultado];

  return (
    <div className="flex flex-col w-full items-center px-6 py-20 lg:py-28">
      <Card className="max-w-xl w-full p-8 sm:p-12 flex flex-col items-center text-center shadow-xl">
        <Icone className={`h-14 w-14 mb-5 ${corIcone}`} weight="fill" aria-hidden="true" />
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4">
          {titulo}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 leading-relaxed">
          {mensagem}
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          {resultado === "falha" ? (
            <Button asChild size="pill" className="px-6 py-2.5 h-auto uppercase tracking-wider">
              <Link href="/lista-de-presentes">Tentar novamente</Link>
            </Button>
          ) : null}
          <Button
            asChild
            variant={resultado === "falha" ? "surface" : "primary"}
            size="pill"
            className="px-6 py-2.5 h-auto uppercase tracking-wider"
          >
            <Link href="/">Voltar ao início</Link>
          </Button>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-8">
          Com carinho, Jair &amp; Aimée
        </p>
      </Card>
    </div>
  );
}
