export type Attendance = "yes" | "no";
export type RequiredField = "fullName" | "whatsapp" | "email";
export type ContactValues = Record<RequiredField, string>;
export type FieldErrors = Partial<Record<RequiredField, string>>;
export type DirtyFields = Partial<Record<RequiredField, boolean>>;

export interface DietaryOption {
  value: string;
  label: string;
  spanTwo?: boolean;
}

export interface AttendanceOption {
  value: Attendance;
  id: string;
  title: string;
  description: string;
}

export interface GuestCountOption {
  value: string;
  label: string;
}

export const DIETARY_OPTIONS: readonly DietaryOption[] = [
  { value: "vegetariano", label: "Vegetariano" },
  { value: "vegano", label: "Vegano" },
  { value: "sem-gluten", label: "Sem Glúten" },
  { value: "sem-lactose", label: "Sem Lactose" },
  { value: "nenhuma", label: "Nenhuma restrição alimentar", spanTwo: true },
];

export const ATTENDANCE_OPTIONS: readonly AttendanceOption[] = [
  {
    value: "yes",
    id: "attendance-yes",
    title: "Sim, com certeza estarei lá!",
    description: "Mal posso esperar para festejar com vocês.",
  },
  {
    value: "no",
    id: "attendance-no",
    title: "Infelizmente não poderei ir",
    description: "Estarei em oração e torcendo pelo casal.",
  },
];

export const GUEST_COUNT_OPTIONS: readonly GuestCountOption[] = [
  { value: "1", label: "Apenas eu (1 pessoa)" },
  { value: "2", label: "+1 Acompanhante (2 pessoas ao total)" },
  { value: "3", label: "+2 Acompanhantes (Família - 3 pessoas)" },
  { value: "4", label: "+3 Acompanhantes (Família - 4 pessoas)" },
];

export function validateField(
  field: RequiredField,
  value: string,
  inputEl?: HTMLInputElement | null
): string | undefined {
  if (field === "fullName") {
    return value.trim().length < 2
      ? "Erro: informe seu nome completo."
      : undefined;
  }

  if (field === "whatsapp") {
    return value.replace(/\D/g, "").length < 10
      ? "Erro: informe um WhatsApp com DDD (ex.: (91) 99999-9999)."
      : undefined;
  }

  const email = value.trim();
  const atIndex = email.indexOf("@");
  const domain = atIndex >= 0 ? email.slice(atIndex + 1) : "";
  const dotIndex = domain.indexOf(".");
  const hasValidFallbackFormat =
    atIndex > 0 &&
    atIndex === email.lastIndexOf("@") &&
    atIndex < email.length - 1 &&
    dotIndex > 0 &&
    dotIndex < domain.length - 1 &&
    !/\s/.test(email);

  if (!email || (inputEl ? !inputEl.validity.valid : !hasValidFallbackFormat)) {
    return "Erro: informe um e-mail válido no formato voce@exemplo.com.";
  }

  return undefined;
}

export function toggleDietaryOption(current: string[], value: string): string[] {
  if (value === "nenhuma") {
    return current.includes("nenhuma") ? [] : ["nenhuma"];
  }

  const withoutNone = current.filter((item) => item !== "nenhuma");
  if (withoutNone.includes(value)) {
    return withoutNone.filter((item) => item !== value);
  }

  return [...withoutNone, value];
}
