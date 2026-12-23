import type { Invite } from "@/components/rsvp/rsvp-api";

export type { Invite };

export class AdminApiError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "AdminApiError";
    this.status = status;
  }

  get unauthorized() {
    return this.status === 401;
  }
}

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL!.replace(/\/+$/, "");

function authHeaders(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

async function request<T>(path: string, init: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${apiBaseUrl}${path}`, init);
  } catch {
    throw new AdminApiError(
      "Não foi possível conectar à API. Verifique se ela está disponível e tente novamente.",
    );
  }

  if (response.status === 401) {
    throw new AdminApiError("Token inválido ou expirado. Entre novamente.", response.status);
  }

  if (response.status === 404) {
    throw new AdminApiError("Convite não encontrado. Ele pode já ter sido excluído.", 404);
  }

  if (!response.ok) {
    throw new AdminApiError(
      "Não foi possível concluir a operação agora. Tente novamente em instantes.",
      response.status,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new AdminApiError("A API retornou uma resposta inválida.");
  }
}

export function listInvites(token: string) {
  return request<Invite[]>("/convites", {
    headers: authHeaders(token),
    cache: "no-store",
  });
}

export function createInvites(token: string, nomes: string[]) {
  return request<Invite[]>("/convites", {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(nomes.map((nome) => ({ nome }))),
  });
}

export function deleteInvite(token: string, codigo: string) {
  return request<void>(`/convites/${encodeURIComponent(codigo)}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
}
