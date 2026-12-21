export type InviteStatus = "pendente" | "confirmado" | "recusado";

export interface Invite {
  codigo: string;
  nome: string;
  status: InviteStatus;
  whatsapp?: string;
  email?: string;
  restricao_alimentar?: string;
  mensagem?: string;
  criado_em: string;
  atualizado_em: string;
}

export class RsvpApiError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "RsvpApiError";
    this.status = status;
  }
}

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL!.replace(/\/+$/, "");

async function requestInvite(path: string, init?: RequestInit): Promise<Invite> {
  let response: Response;

  try {
    response = await fetch(`${apiBaseUrl}${path}`, init);
  } catch {
    throw new RsvpApiError(
      "Não foi possível conectar à API. Verifique se ela está disponível e tente novamente."
    );
  }

  if (response.status === 404) {
    throw new RsvpApiError(
      "Convite não encontrado. Confira o código informado.",
      response.status
    );
  }

  if (!response.ok) {
    throw new RsvpApiError(
      "Não foi possível concluir a operação agora. Tente novamente em instantes.",
      response.status
    );
  }

  try {
    return (await response.json()) as Invite;
  } catch {
    throw new RsvpApiError("A API retornou uma resposta inválida.");
  }
}

function invitePath(codigo: string) {
  return `/convites/${encodeURIComponent(codigo)}`;
}

export function fetchInvite(codigo: string) {
  return requestInvite(invitePath(codigo), { cache: "no-store" });
}

export function confirmInvitePresence(invite: Invite) {
  return requestInvite(`${invitePath(invite.codigo)}/confirmacao`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      confirmado: true,
      whatsapp: invite.whatsapp,
      email: invite.email,
      restricao_alimentar: invite.restricao_alimentar,
      mensagem: invite.mensagem,
    }),
  });
}
