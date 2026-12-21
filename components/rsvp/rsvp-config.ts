export type RequiredField = "inviteCode";
export type RsvpValues = Record<RequiredField, string>;
export type FieldErrors = Partial<Record<RequiredField, string>>;
export type DirtyFields = Partial<Record<RequiredField, boolean>>;

const INVITE_CODE_PATTERN = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{8}$/;

export function normalizeInviteCode(value: string) {
  return value.trim().toUpperCase();
}

export function validateField(
  field: RequiredField,
  value: string
): string | undefined {
  if (
    field === "inviteCode" &&
    INVITE_CODE_PATTERN.test(normalizeInviteCode(value))
  ) {
    return undefined;
  }

  return "Erro: informe o código de 8 caracteres do seu convite.";
}
