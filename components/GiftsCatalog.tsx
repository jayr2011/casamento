"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { GiftPaymentDialog } from "@/components/gifts/GiftPaymentDialog";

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
    id: "geladeira",
    title: "Geladeira",
    modalTitle: "Geladeira",
    description: "Para manter sempre fresquinhos os ingredientes dos nossos almoços em família.",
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
      "Roupas limpinhas e sequinhas para a Memezinha em qualquer estação.",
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

interface GiftCardProps {
  gift: GiftItem;
  deferred: boolean;
  onSelect: (gift: GiftItem) => void;
}

function GiftCard({ gift, deferred, onSelect }: Readonly<GiftCardProps>) {
  return (
    <Card
      className={cn(
        "group flex flex-col overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
        deferred && "defer-render-card",
      )}
    >
      <div className="relative h-56 w-full overflow-hidden bg-surface-container-high">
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
              gift.categoryColorClass,
            )}
          >
            {gift.categoryLabel}
          </span>
          <h3 className="font-headline-sm text-headline-sm text-primary mb-2">{gift.title}</h3>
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
              onClick={() => onSelect(gift)}
              className="px-4 py-2.5 h-auto uppercase tracking-wider"
            >
              Presentear
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function GiftsCatalog() {
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);

  function handleClose() {
    setSelectedGift(null);
  }

  function handleOpenChange(open: boolean) {
    if (!open) {
      handleClose();
    }
  }

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 w-full">
        {GIFTS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            {GIFTS.map((gift, index) => (
              <GiftCard
                key={gift.id}
                gift={gift}
                deferred={index >= 4}
                onSelect={setSelectedGift}
              />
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

      <Dialog open={Boolean(selectedGift)} onOpenChange={handleOpenChange}>
        <DialogContent>
          {selectedGift ? (
            <GiftPaymentDialog
              key={selectedGift.id}
              titulo={`Presente: ${selectedGift.title}`}
              modalTitle={selectedGift.modalTitle}
              categoryLabel={selectedGift.categoryLabel}
              presenteId={selectedGift.id}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
