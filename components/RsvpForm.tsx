"use client";

import { useState } from "react";
import { ArrowRight, CheckCheck, Heart, HeartCrack } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

const DIETARY_OPTIONS = [
  { value: "vegetariano", label: "Vegetariano" },
  { value: "vegano", label: "Vegano" },
  { value: "sem-gluten", label: "Sem Glúten" },
  { value: "sem-lactose", label: "Sem Lactose" },
  { value: "nenhuma", label: "Nenhuma restrição alimentar", spanTwo: true },
];

export function RsvpForm() {
  const [fullName, setFullName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [attendance, setAttendance] = useState<"yes" | "no">("yes");
  const [guestsCount, setGuestsCount] = useState("1");
  const [diets, setDiets] = useState<string[]>(["nenhuma"]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function toggleDiet(value: string) {
    setDiets((prev) => {
      if (value === "nenhuma") {
        return prev.includes("nenhuma") ? [] : ["nenhuma"];
      }
      const withoutNone = prev.filter((item) => item !== "nenhuma");
      if (withoutNone.includes(value)) {
        return withoutNone.filter((item) => item !== value);
      }
      return [...withoutNone, value];
    });
  }

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 px-6">
        <div className="w-20 h-20 rounded-full bg-secondary-fixed/50 text-secondary flex items-center justify-center mb-6 shadow-md">
          <Heart className="h-10 w-10 fill-secondary" strokeWidth={1.5} />
        </div>
        <h3 className="font-headline-md text-headline-md text-primary mb-3">
          Obrigado pela sua resposta{fullName ? `, ${fullName}` : ""}!
        </h3>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-8">
          {attendance === "yes"
            ? "Seu registro foi enviado aos noivos com absoluto sucesso. Mal podemos esperar para comemorar este dia tão especial ao seu lado!"
            : "Agradecemos muito pelo carinho em nos avisar. Você estará em nossos corações neste dia especial!"}
        </p>
        <Button
          type="button"
          variant="surface"
          size="pill"
          onClick={() => setSubmitted(false)}
          className="px-6 py-2.5 h-auto uppercase tracking-wider"
        >
          Editar Resposta
        </Button>
      </div>
    );
  }

  const isNotAttending = attendance === "no";

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
      {/* Section 1: Identificação */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
            1. Seus Dados
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            * Campos obrigatórios
          </span>
        </div>

        <div className="space-y-2">
          <Label htmlFor="full-name" className="flex items-center gap-1.5">
            Nome Completo do Convidado Principal{" "}
            <span className="text-error">*</span>
          </Label>
          <Input
            id="full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Ex: Carlos Eduardo de Almeida"
            className="h-12"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="whatsapp" className="flex items-center gap-1.5">
              Telefone / WhatsApp <span className="text-error">*</span>
            </Label>
            <Input
              id="whatsapp"
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="(00) 00000-0000"
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-1.5">
              E-mail de Contato <span className="text-error">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.email@exemplo.com"
              className="h-12"
            />
          </div>
        </div>
      </div>

      <Separator className="bg-surface-container" />

      {/* Section 2: Decisão de Presença */}
      <div className="space-y-4">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold block">
          2. Você irá comparecer? *
        </span>
        <RadioGroup
          value={attendance}
          onValueChange={(value) => setAttendance(value as "yes" | "no")}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <label
            htmlFor="attendance-yes"
            className={cn(
              "cursor-pointer group flex flex-col p-5 rounded-xl transition-all duration-200 relative overflow-hidden border",
              attendance === "yes"
                ? "bg-surface-container border-primary-container/40 shadow-sm"
                : "bg-surface-container-low border-transparent"
            )}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
                <CheckCheck className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </div>
              <RadioGroupItem value="yes" id="attendance-yes" />
            </div>
            <span className="font-label-lg text-label-lg text-primary font-semibold">
              Sim, com certeza estarei lá!
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Mal posso esperar para festejar com vocês.
            </span>
          </label>

          <label
            htmlFor="attendance-no"
            className={cn(
              "cursor-pointer group flex flex-col p-5 rounded-xl transition-all duration-200 relative overflow-hidden border",
              attendance === "no"
                ? "bg-surface-container border-primary-container/40 shadow-sm"
                : "bg-surface-container-low border-transparent"
            )}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-full bg-surface-dim text-on-surface-variant flex items-center justify-center">
                <HeartCrack className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </div>
              <RadioGroupItem value="no" id="attendance-no" />
            </div>
            <span className="font-label-lg text-label-lg text-primary font-semibold">
              Infelizmente não poderei ir
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Estarei em oração e torcendo pelo casal.
            </span>
          </label>
        </RadioGroup>
      </div>

      {/* Section 3: Acompanhantes */}
      <div
        className={cn(
          "space-y-4 transition-opacity duration-200",
          isNotAttending ? "opacity-35 pointer-events-none" : "opacity-100"
        )}
      >
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold block">
          3. Número de Convidados
        </span>
        <div className="space-y-2">
          <Label htmlFor="guests-count" className="block">
            Quantidade de pessoas confirmadas sob o seu convite
          </Label>
          <Select
            value={guestsCount}
            onValueChange={setGuestsCount}
            disabled={isNotAttending}
          >
            <SelectTrigger id="guests-count" className="h-12 rounded-lg">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Apenas eu (1 pessoa)</SelectItem>
              <SelectItem value="2">
                +1 Acompanhante (2 pessoas ao total)
              </SelectItem>
              <SelectItem value="3">
                +2 Acompanhantes (Família - 3 pessoas)
              </SelectItem>
              <SelectItem value="4">
                +3 Acompanhantes (Família - 4 pessoas)
              </SelectItem>
            </SelectContent>
          </Select>
          <p className="font-body-sm text-body-sm text-on-surface-variant italic">
            * Por favor, selecione apenas pessoas contempladas nominalmente no seu
            convite físico/digital.
          </p>
        </div>
      </div>

      <Separator className="bg-surface-container" />

      {/* Section 4: Restrições Alimentares */}
      <div
        className={cn(
          "space-y-4 transition-opacity duration-200",
          isNotAttending ? "opacity-35 pointer-events-none" : "opacity-100"
        )}
      >
        <div className="flex flex-col">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
            4. Restrições Alimentares
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            Informe o buffet para prepararmos um menu adaptado à sua saúde e
            conforto.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
          {DIETARY_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              htmlFor={`diet-${opt.value}`}
              className={cn(
                "flex items-center gap-2.5 p-3 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors border border-outline-variant/20",
                opt.spanTwo && "col-span-2"
              )}
            >
              <Checkbox
                id={`diet-${opt.value}`}
                disabled={isNotAttending}
                checked={diets.includes(opt.value)}
                onCheckedChange={() => toggleDiet(opt.value)}
              />
              <span className="font-body-md text-body-md text-on-surface">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <Separator className="bg-surface-container" />

      {/* Section 5: Mensagem Carinhosa */}
      <div className="space-y-2">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold block">
          5. Recado Especial
        </span>
        <Label htmlFor="blessing-message" className="block">
          Deixe um recado com carinho para os noivos Jair &amp; Aimée
        </Label>
        <Textarea
          id="blessing-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Escreva seus votos de amor, conselhos ou recordações queridas..."
          className="resize-none"
        />
      </div>

      {/* Submit Button */}
      <div className="pt-4">
        <Button
          type="submit"
          size="pill"
          className="w-full py-4 h-auto px-8 uppercase tracking-wider shadow-[0_8px_24px_rgba(90,29,34,0.22)] hover:shadow-[0_12px_28px_rgba(191,176,101,0.35)] gap-3 group"
        >
          <span>Confirmar Presença no Casamento</span>
          <ArrowRight
            className="h-5 w-5 transition-transform group-hover:translate-x-1"
            strokeWidth={1.5}
          />
        </Button>
        <p className="text-center font-body-sm text-body-sm text-on-surface-variant mt-3">
          Você receberá um comprovante de confirmação no seu e-mail cadastrado.
        </p>
      </div>
    </form>
  );
}
