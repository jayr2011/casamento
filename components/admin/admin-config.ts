import type { Invite, InviteStatus } from "@/components/rsvp/rsvp-api";

export const ADMIN_TOKEN_STORAGE_KEY = "casamento_admin_token";

export const STATUS_LABELS: Record<InviteStatus, string> = {
  pendente: "Pendente",
  confirmado: "Confirmado",
  recusado: "Recusado",
};

export function buildInviteLink(codigo: string) {
  return `${window.location.origin}/confirmacao-rsvp?codigo=${encodeURIComponent(codigo)}`;
}

export function buildInviteMessage(invite: Invite) {
  const link = buildInviteLink(invite.codigo);
  return [
    `Olá, ${invite.nome}! Você está convidado(a) para o casamento de Jair & Aimée, no dia 22 de fevereiro de 2027, às 16h, na Quinta das Flores.`,
    "",
    `Confirme sua presença pelo link: ${link}`,
    "",
    `Seu código de convite é: ${invite.codigo}`,
    "",
    "Contamos com você para celebrar esse dia tão especial!",
  ].join("\n");
}

export function parseNamesInput(raw: string) {
  return raw
    .split("\n")
    .map((linha) => linha.trim())
    .filter((linha) => linha.length > 0);
}
