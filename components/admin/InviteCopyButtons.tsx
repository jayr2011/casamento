"use client";

import { CopySimpleIcon, WhatsappLogoIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import type { Invite } from "./admin-api";
import { buildInviteLink, buildInviteMessage } from "./admin-config";

interface InviteCopyButtonsProps {
  invite: Invite;
  onToast: (kind: "success" | "error", message: string) => void;
}

export function InviteCopyButtons({ invite, onToast }: InviteCopyButtonsProps) {
  async function copiar(texto: string, descricao: string) {
    try {
      await navigator.clipboard.writeText(texto);
      onToast("success", `${descricao} copiado!`);
    } catch {
      onToast("error", `Não foi possível copiar ${descricao.toLowerCase()}.`);
    }
  }

  return (
    <div className="flex items-center gap-1">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        title="Copiar link do convite"
        aria-label={`Copiar link do convite de ${invite.nome}`}
        onClick={() => copiar(buildInviteLink(invite.codigo), "Link")}
        className="h-9 w-9"
      >
        <CopySimpleIcon className="h-4 w-4" weight="regular" aria-hidden="true" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        title="Copiar mensagem para WhatsApp"
        aria-label={`Copiar mensagem de convite de ${invite.nome} para WhatsApp`}
        onClick={() => copiar(buildInviteMessage(invite), "Mensagem")}
        className="h-9 w-9"
      >
        <WhatsappLogoIcon className="h-4 w-4" weight="regular" aria-hidden="true" />
      </Button>
    </div>
  );
}
