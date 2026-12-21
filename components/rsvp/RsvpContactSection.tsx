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
  inviteCodeRef: RefObject<HTMLInputElement | null>;
  disabled?: boolean;
  onFieldChange: (field: RequiredField, value: string) => void;
  onFieldBlur: (field: RequiredField, value: string) => void;
}

export function RsvpContactSection({
  values,
  errors,
  inviteCodeRef,
  disabled,
  onFieldChange,
  onFieldBlur,
}: RsvpContactSectionProps) {
  return (
    <RsvpFieldset legend="Consulta do Convite" className="space-y-5">
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1!">
        * Campo obrigatório
      </p>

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
          disabled={disabled}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="characters"
          spellCheck={false}
          enterKeyHint="done"
          aria-invalid={errors.inviteCode ? "true" : "false"}
          aria-describedby={errors.inviteCode ? "invite-code-error" : undefined}
          value={values.inviteCode}
          onChange={(e) => onFieldChange("inviteCode", e.target.value)}
          onBlur={(e) => onFieldBlur("inviteCode", e.target.value)}
          placeholder="Ex: A7B9C2D4"
          className="uppercase tracking-[0.18em]"
        />
      </RequiredFormField>
    </RsvpFieldset>
  );
}
