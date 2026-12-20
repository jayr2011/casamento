export type RequiredField = "fullName" | "inviteCode";
export type RsvpValues = Record<RequiredField, string>;
export type FieldErrors = Partial<Record<RequiredField, string>>;
export type DirtyFields = Partial<Record<RequiredField, boolean>>;

export function validateField(
  field: RequiredField,
  value: string
): string | undefined {
  if (field === "fullName") {
    return value.trim().length < 2
      ? "Erro: informe seu nome completo."
      : undefined;
  }

  return value.trim().length < 3
    ? "Erro: informe o código do seu convite."
    : undefined;
}
