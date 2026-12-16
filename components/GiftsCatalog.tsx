"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

interface GiftItem {
  id: string;
  title: string;
  modalTitle: string;
  description: string;
  category: "cozinha" | "lavanderia";
  categoryLabel: string;
  categoryColorClass: string;
  image: string;
}

const GIFTS: GiftItem[] = [
  {
    id: "geladeira-side-by-side",
    title: "Geladeira Side by Side Inox",
    modalTitle: "Geladeira Side by Side para a Cozinha Nova",
    description:
      "Para manter sempre fresquinhos os ingredientes dos nossos almoços em família e os brindes com os amigos.",
    category: "cozinha",
    categoryLabel: "Cozinha",
    categoryColorClass: "text-tertiary",
    image:
      "https://images.unsplash.com/photo-1721613877687-c9099b698faa?auto=format&fit=crop&w=600&q=70",
  },
  {
    id: "fogao-cinco-bocas",
    title: "Fogão 5 Bocas",
    modalTitle: "Fogão 5 Bocas para Nossas Receitas",
    description:
      "Para cozinharmos juntos nossas receitas favoritas e inventarmos novos sabores a dois.",
    category: "cozinha",
    categoryLabel: "Cozinha",
    categoryColorClass: "text-tertiary",
    image:
      "https://plus.unsplash.com/premium_photo-1661319207947-85b8238a85b4?auto=format&fit=crop&w=600&q=70",
  },
  {
    id: "lava-e-seca",
    title: "Lava e Seca",
    modalTitle: "Lava e Seca para a Lavanderia",
    description:
      "Roupas limpinhas e sequinhas em qualquer estação, com mais tempo livre para aproveitarmos juntos.",
    category: "lavanderia",
    categoryLabel: "Lavanderia",
    categoryColorClass: "text-primary",
    image:
      "https://plus.unsplash.com/premium_photo-1664372899366-d5fb20b332d1?auto=format&fit=crop&w=600&q=70",
  },
  {
    id: "lava-loucas",
    title: "Lava-Louças",
    modalTitle: "Lava-Louças para a Cozinha Nova",
    description:
      "Menos tempo na pia depois dos jantares e mais tempo a dois aproveitando o novo lar.",
    category: "cozinha",
    categoryLabel: "Cozinha",
    categoryColorClass: "text-tertiary",
    image:
      "https://plus.unsplash.com/premium_photo-1677354539664-a7d5212ad42f?auto=format&fit=crop&w=600&q=70",
  },
];

export function GiftsCatalog() {
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [giftAmount, setGiftAmount] = useState("");
  const [giftAmountDirty, setGiftAmountDirty] = useState(false);
  const [giftAmountError, setGiftAmountError] = useState<string | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestNameDirty, setGuestNameDirty] = useState(false);
  const [guestNameError, setGuestNameError] = useState<string | null>(null);
  const [guestMessage, setGuestMessage] = useState("");
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const guestNameRef = useRef<HTMLInputElement>(null);
  const giftAmountRef = useRef<HTMLInputElement>(null);

  function validateGuestName(value: string) {
    return value.trim().length < 2
      ? "Erro: informe seu nome completo."
      : null;
  }

  function parseGiftAmount(value: string) {
    const normalized = value.trim().replace(/\s/g, "");
    const validFormat =
      /^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(normalized) ||
      /^\d+(?:,\d{1,2})?$/.test(normalized);

    if (!validFormat) {
      return null;
    }

    const amount = Number(normalized.replace(/\./g, "").replace(",", "."));
    return amount > 0 ? amount : null;
  }

  function validateGiftAmount(value: string) {
    return parseGiftAmount(value) === null
      ? "Erro: informe um valor válido maior que zero."
      : null;
  }

  function openModal(gift: GiftItem) {
    setSelectedGift(gift);
    setGiftAmount("");
    setGiftAmountDirty(false);
    setGiftAmountError(null);
    setGuestName("");
    setGuestNameDirty(false);
    setGuestNameError(null);
    setGuestMessage("");
    setModalSubmitted(false);
  }

  function closeModal() {
    setSelectedGift(null);
    setGiftAmountDirty(false);
    setGiftAmountError(null);
    setGuestNameDirty(false);
    setGuestNameError(null);
  }

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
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

    setModalSubmitted(true);
  }

  const parsedGiftAmount = parseGiftAmount(giftAmount);
  const totalFormatted = parsedGiftAmount
    ? parsedGiftAmount.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
      })
    : "0,00";

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 w-full">
        {/* Product Grid */}
        {GIFTS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            {GIFTS.map((gift, index) => (
              <Card
                key={gift.id}
                className={cn(
                  "group flex flex-col overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                  index >= 4 && "defer-render-card"
                )}
              >
                <div className="relative h-56 w-full overflow-hidden bg-surface-container-high">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={gift.image}
                    alt={gift.title}
                    width={600}
                    height={448}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <span
                      className={cn(
                        "block font-label-sm text-label-sm uppercase tracking-widest font-semibold mb-1",
                        gift.categoryColorClass
                      )}
                    >
                      {gift.categoryLabel}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
                      {gift.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-6 line-clamp-2">
                      {gift.description}
                    </p>
                  </div>

                  <div>
                    <Separator className="mb-4 bg-surface-container" />

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                          Contribuição
                        </span>
                        <span className="font-body-md text-body-md text-primary font-semibold">
                          Valor livre
                        </span>
                      </div>
                      <Button
                        type="button"
                        size="pill"
                        onClick={() => openModal(gift)}
                        className="px-4 py-2.5 h-auto uppercase tracking-wider shadow-md"
                      >
                        Presentear
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 flex flex-col items-center justify-center">
            <h3 className="font-headline-sm text-headline-sm text-primary mb-1">
              Nenhum presente disponível
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Volte em breve para conferir a lista de presentes.
            </p>
          </div>
        )}
      </section>

      {/* Interactive Gift Checkout Dialog */}
      <Dialog
        open={Boolean(selectedGift)}
        onOpenChange={(open) => {
          if (!open) {
            closeModal();
          }
        }}
      >
        <DialogContent>
          {selectedGift ? (
            <>
              <DialogHeader className="items-center text-center mb-2">
                <span className="font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary mb-2">
                  {selectedGift.categoryLabel}
                </span>
                <DialogTitle>{selectedGift.modalTitle}</DialogTitle>
                <DialogDescription>
                  Preencha seus dados para enviar um recado com o presente.
                </DialogDescription>
              </DialogHeader>

              {!modalSubmitted ? (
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
                      aria-describedby={
                        guestNameError ? "gift-guest-name-error" : undefined
                      }
                      value={guestName}
                      onChange={(e) => {
                        const val = e.target.value;
                        setGuestName(val);
                        setGuestNameDirty(true);
                        if (guestNameError && !validateGuestName(val)) {
                          setGuestNameError(null);
                        }
                      }}
                      onBlur={(e) => {
                        if (guestNameDirty || guestNameError) {
                          setGuestNameError(validateGuestName(e.target.value));
                        }
                      }}
                      placeholder="Como quer ser identificado"
                    />
                    {guestNameError ? (
                      <p
                        id="gift-guest-name-error"
                        className="font-body-sm text-body-sm text-error"
                      >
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
                    <p
                      id="gift-amount-hint"
                      className="font-body-sm text-body-sm text-on-surface-variant"
                    >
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
                          giftAmountError
                            ? "gift-amount-hint gift-amount-error"
                            : "gift-amount-hint"
                        }
                        value={giftAmount}
                        onChange={(e) => {
                          const val = e.target.value;
                          setGiftAmount(val);
                          setGiftAmountDirty(true);
                          if (giftAmountError && !validateGiftAmount(val)) {
                            setGiftAmountError(null);
                          }
                        }}
                        onBlur={(e) => {
                          if (giftAmountDirty || giftAmountError) {
                            setGiftAmountError(
                              validateGiftAmount(e.target.value)
                            );
                          }
                        }}
                        placeholder="150,00"
                        className="pl-11"
                      />
                    </div>
                    {giftAmountError ? (
                      <p
                        id="gift-amount-error"
                        className="font-body-sm text-body-sm text-error"
                      >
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
                      className="w-full py-3.5 h-auto uppercase tracking-wider font-semibold shadow-lg"
                    >
                      <span>Confirmar &amp; Ir para Pagamento</span>
                    </Button>
                  </div>
                </form>
              ) : (
                <div role="status" className="text-center py-6">
                  <h4 className="font-headline-md text-headline-md text-primary mb-2">
                    Muito Obrigado de Coração!
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                    {guestName ? `${guestName}, seu` : "Seu"} presente e recado
                    aqueceram nossos corações. Finalize via PIX para nossa chave
                    oficial (R$ {totalFormatted}) para confirmar o presente!
                  </p>
                  <Button
                    type="button"
                    variant="primary"
                    size="pill"
                    onClick={closeModal}
                    className="px-6 py-2.5 h-auto uppercase tracking-wider"
                  >
                    Fechar
                  </Button>
                </div>
              )}
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
