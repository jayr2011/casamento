export interface ContribuicaoCriada {
  id: string;
  init_point: string;
}

export interface NovaContribuicao {
  nome: string;
  mensagem?: string;
  presente_id?: string;
  titulo: string;
  valor_centavos: number;
}

export class GiftsApiError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "GiftsApiError";
    this.status = status;
  }
}

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL!.replace(/\/+$/, "");

export async function criarContribuicao(
  contribuicao: NovaContribuicao,
): Promise<ContribuicaoCriada> {
  let response: Response;

  try {
    response = await fetch(`${apiBaseUrl}/contribuicoes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contribuicao),
    });
  } catch {
    throw new GiftsApiError(
      "Não foi possível conectar à API. Verifique sua conexão e tente novamente.",
    );
  }

  if (!response.ok) {
    throw new GiftsApiError(
      "Não foi possível iniciar o pagamento agora. Tente novamente em instantes.",
      response.status,
    );
  }

  return (await response.json()) as ContribuicaoCriada;
}
