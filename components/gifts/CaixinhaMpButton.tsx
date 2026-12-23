"use client";

import { useState } from "react";
import { CreditCardIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { GiftPaymentDialog } from "@/components/gifts/GiftPaymentDialog";

export function CaixinhaMpButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="w-full max-w-lg mb-8">
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed block mb-2 font-semibold">
          Prefere cartão de crédito ou boleto?
        </span>
        <Button
          type="button"
          variant="gold"
          onClick={() => setOpen(true)}
          className="h-11 px-5 rounded-lg tracking-wider uppercase w-full sm:w-auto"
        >
          <CreditCardIcon className="h-4.5 w-4.5" weight="regular" aria-hidden="true" />
          <span>Presentear pelo Mercado Pago</span>
        </Button>
        <p className="font-label-sm text-label-sm text-on-primary/70 mt-2">
          Parcelamento em até 12x, PIX ou boleto — com taxas do Mercado Pago.
        </p>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          {open ? (
            <GiftPaymentDialog
              titulo="Caixinha de casamento Jair & Aimee"
              modalTitle="Caixinha de Casamento"
              categoryLabel="Valor Livre"
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
