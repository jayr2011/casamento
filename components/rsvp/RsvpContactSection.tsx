"use client";

import type { ReactNode, RefObject } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RsvpFieldset } from "./RsvpFieldset";
import type { FieldErrors, RequiredField, RsvpValues } from "./rsvp-config";

interface RequiredFormFieldProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}

function RequiredFormField({
  id,
  label,
  error,
  children,
}: RequiredFormFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="flex items-center gap-1.5">
        {label}{" "}
        <span className="text-error" aria-hidden="true">
          *
        </span>
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="font-body-sm text-body-sm text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface RsvpContactSectionProps {
  values: RsvpValues;
  errors: FieldErrors;
  fullNameRef: RefObject<HTMLInputElement | null>;
  inviteCodeRef: RefObject<HTMLInputElement | null>;
  onFieldChange: (field: RequiredField, value: string) => void;
  onFieldBlur: (field: RequiredField, value: string) => void;
}

export function RsvpContactSection({
  values,
  errors,
  fullNameRef,
  inviteCodeRef,
  onFieldChange,
  onFieldBlur,
}: RsvpContactSectionProps) {
  return (
    <RsvpFieldset legend="Seus Dados" className="space-y-5">
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1!">
        * Campos obrigatórios
      </p>

      <RequiredFormField
        id="full-name"
        label="Nome Completo do Convidado"
        error={errors.fullName}
      >
        <Input
          ref={fullNameRef}
          id="full-name"
          name="fullName"
          type="text"
          required
          autoComplete="name"
          enterKeyHint="next"
          aria-invalid={errors.fullName ? "true" : "false"}
          aria-describedby={errors.fullName ? "full-name-error" : undefined}
          value={values.fullName}
          onChange={(e) => onFieldChange("fullName", e.target.value)}
          onBlur={(e) => onFieldBlur("fullName", e.target.value)}
          placeholder="Ex: Carlos Eduardo de Almeida"
        />
      </RequiredFormField>

      <RequiredFormField
        id="invite-code"
        label="Código do Convite"
        error={errors.inviteCode}
      >
        <Input
          ref={inviteCodeRef}
          id="invite-code"
          name="inviteCode"
          type="text"
          required
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="done"
          aria-invalid={errors.inviteCode ? "true" : "false"}
          aria-describedby={errors.inviteCode ? "invite-code-error" : undefined}
          value={values.inviteCode}
          onChange={(e) => onFieldChange("inviteCode", e.target.value)}
          onBlur={(e) => onFieldBlur("inviteCode", e.target.value)}
          placeholder="Digite o código do seu convite"
        />
      </RequiredFormField>
    </RsvpFieldset>
  );
}
