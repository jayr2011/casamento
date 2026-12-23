"use client";

import { useRef, useState } from "react";
import { ArrowClockwiseIcon, LockKeyIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { criarContribuicao, GiftsApiError } from "@/components/gifts/gifts-api";

function validateGuestName(value: string) {
  return value.trim().length < 2 ? "Erro: informe seu nome completo." : null;
}

function parseGiftAmount(value: string) {
  const normalized = value.trim().replace(/\s/g, "");
  const validFormat =
    /^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(normalized) || /^\d+(?:,\d{1,2})?$/.test(normalized);

  if (!validFormat) {
    return null;
  }

  const amount = Number(normalized.replace(/\./g, "").replace(",", "."));
  return amount > 0 ? amount : null;
}

function validateGiftAmount(value: string) {
  return parseGiftAmount(value) === null ? "Erro: informe um valor válido maior que zero." : null;
}

function formatGiftAmount(value: string) {
  const amount = parseGiftAmount(value);

  return amount === null ? "0,00" : amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
}

type PaymentStep = "form" | "enviando" | "erro";

interface GiftPaymentDialogProps {
  titulo: string;
  modalTitle: string;
  categoryLabel?: string;
  presenteId?: string;
}

export function GiftPaymentDialog({
  titulo,
  modalTitle,
  categoryLabel,
  presenteId,
}: Readonly<GiftPaymentDialogProps>) {
  const [step, setStep] = useState<PaymentStep>("form");
  const [apiError, setApiError] = useState<string | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestNameDirty, setGuestNameDirty] = useState(false);
  const [guestNameError, setGuestNameError] = useState<string | null>(null);
  const [giftAmount, setGiftAmount] = useState("");
  const [giftAmountDirty, setGiftAmountDirty] = useState(false);
  const [giftAmountError, setGiftAmountError] = useState<string | null>(null);
  const [guestMessage, setGuestMessage] = useState("");
  const guestNameRef = useRef<HTMLInputElement>(null);
  const giftAmountRef = useRef<HTMLInputElement>(null);
  const totalFormatted = formatGiftAmount(giftAmount);

  function handleGuestNameChange(value: string) {
    setGuestName(value);
    setGuestNameDirty(true);

    if (guestNameError && !validateGuestName(value)) {
      setGuestNameError(null);
    }
  }

  function handleGuestNameBlur(value: string) {
    if (guestNameDirty || guestNameError) {
      setGuestNameError(validateGuestName(value));
    }
  }

  function handleGiftAmountChange(value: string) {
    setGiftAmount(value);
    setGiftAmountDirty(true);

    if (giftAmountError && !validateGiftAmount(value)) {
      setGiftAmountError(null);
    }
  }

  function handleGiftAmountBlur(value: string) {
    if (giftAmountDirty || giftAmountError) {
      setGiftAmountError(validateGiftAmount(value));
    }
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const nameError = validateGuestName(guestName);
    const amountError = validateGiftAmount(giftAmount);

    setGuestNameDirty(true);
    setGiftAmountDirty(true);
    setGuestNameError(nameError);
    setGiftAmountError(amountError);

    if (nameError) {
      guestNameRef.current?.focus();
      return;
    }

    if (amountError) {
      giftAmountRef.current?.focus();
      return;
    }

    const amount = parseGiftAmount(giftAmount);
    if (amount === null) {
      return;
    }

    setStep("enviando");
    setApiError(null);

    try {
      const mensagem = guestMessage.trim();
      const criada = await criarContribuicao({
        nome: guestName.trim(),
        ...(mensagem ? { mensagem } : {}),
        ...(presenteId ? { presente_id: presenteId } : {}),
        titulo,
        valor_centavos: Math.round(amount * 100),
      });
      window.location.href = criada.init_point;
    } catch (error) {
      setApiError(
        error instanceof GiftsApiError
          ? error.message
          : "Não foi possível iniciar o pagamento agora. Tente novamente em instantes.",
      );
      setStep("erro");
    }
  }

  if (step === "enviando") {
    return (
      <output className="block text-center py-8" aria-live="polite">
        <div
          className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-2 border-secondary border-t-transparent"
          aria-hidden="true"
        />
        <h4 className="font-headline-md text-headline-md text-primary mb-2">
          Preparando seu pagamento...
        </h4>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Você será redirecionado ao Mercado Pago para concluir com segurança.
        </p>
      </output>
    );
  }

  return (
    <>
      <DialogHeader className="items-center text-center mb-2">
        {categoryLabel ? (
          <span className="font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary mb-2">
            {categoryLabel}
          </span>
        ) : null}
        <DialogTitle>{modalTitle}</DialogTitle>
        <DialogDescription>
          Preencha seus dados e conclua o pagamento no Mercado Pago com cartão, PIX ou boleto.
        </DialogDescription>
      </DialogHeader>

      {step === "erro" && apiError ? (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-error/40 bg-error/10 px-4 py-3 text-center"
        >
          <p className="font-body-sm text-body-sm text-error mb-3">{apiError}</p>
          <Button
            type="button"
            variant="surface"
            size="sm"
            onClick={() => setStep("form")}
            className="text-on-surface"
          >
            <ArrowClockwiseIcon className="h-4 w-4" weight="bold" aria-hidden="true" />
            <span>Tentar novamente</span>
          </Button>
        </div>
      ) : null}

      <form className="space-y-4" noValidate onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <Label
            htmlFor="gift-guest-name"
            className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold"
          >
            Seu Nome Completo{" "}
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </Label>
          <Input
            ref={guestNameRef}
            id="gift-guest-name"
            name="guestName"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            aria-invalid={guestNameError ? "true" : "false"}
            aria-describedby={guestNameError ? "gift-guest-name-error" : undefined}
            value={guestName}
            onChange={(e) => handleGuestNameChange(e.target.value)}
            onBlur={(e) => handleGuestNameBlur(e.target.value)}
            placeholder="Como quer ser identificado"
          />
          {guestNameError ? (
            <p id="gift-guest-name-error" className="font-body-sm text-body-sm text-error">
              {guestNameError}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="gift-amount"
            className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold"
          >
            Valor do Presente{" "}
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </Label>
          <p id="gift-amount-hint" className="font-body-sm text-body-sm text-on-surface-variant">
            Escolha quanto deseja contribuir para este presente.
          </p>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-body-md text-on-surface-variant">
              R$
            </span>
            <Input
              ref={giftAmountRef}
              id="gift-amount"
              name="giftAmount"
              type="text"
              required
              inputMode="decimal"
              enterKeyHint="next"
              aria-invalid={giftAmountError ? "true" : "false"}
              aria-describedby={
                giftAmountError ? "gift-amount-hint gift-amount-error" : "gift-amount-hint"
              }
              value={giftAmount}
              onChange={(e) => handleGiftAmountChange(e.target.value)}
              onBlur={(e) => handleGiftAmountBlur(e.target.value)}
              placeholder="150,00"
              className="pl-11"
            />
          </div>
          {giftAmountError ? (
            <p id="gift-amount-error" className="font-body-sm text-body-sm text-error">
              {giftAmountError}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="gift-guest-message"
            className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold"
          >
            Mensagem de Carinho aos Noivos
          </Label>
          <Textarea
            id="gift-guest-message"
            name="guestMessage"
            rows={3}
            enterKeyHint="done"
            value={guestMessage}
            onChange={(e) => setGuestMessage(e.target.value)}
            placeholder="Escreva votos de felicidade para Jair & Aimée..."
            className="min-h-21"
          />
        </div>

        <div className="pt-2">
          <Separator className="bg-surface-container-high" />
          <div className="flex justify-between items-center py-3">
            <span className="font-label-lg text-label-lg text-on-surface-variant">
              Total do Presente:
            </span>
            <span className="font-headline-sm text-headline-sm text-primary font-bold">
              R$ {totalFormatted}
            </span>
          </div>
          <Button
            type="submit"
            size="lg"
            className="w-full py-3.5 h-auto uppercase tracking-wider font-semibold"
          >
            <span>Confirmar &amp; Ir para Pagamento</span>
          </Button>
          <p className="mt-3 flex items-center justify-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
            <LockKeyIcon className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            Pagamento processado com segurança pelo Mercado Pago
          </p>
        </div>
      </form>
    </>
  );
}
