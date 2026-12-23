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

function RequiredFormField({ id, label, error, children }: Readonly<RequiredFormFieldProps>) {
  return (
    <div className="space-y-2.5">
      <Label htmlFor={id} className="flex items-center justify-center gap-1.5">
        {label}{" "}
        <span className="text-error" aria-hidden="true">
          *
        </span>
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="font-body-sm text-body-sm text-error text-center">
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
}: Readonly<RsvpContactSectionProps>) {
  return (
    <RsvpFieldset
      legend="Consulta do Convite"
      legendClassName="w-full text-center"
      className="space-y-6"
    >
      <div className="space-y-2 text-center pt-2">
        <h2 className="font-headline-md text-headline-md sm:text-headline-lg-mobile text-primary">
          Consulte seu Convite
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
          Digite o código de 8 caracteres informado no seu convite físico ou digital.
        </p>
      </div>

      <RequiredFormField id="invite-code" label="Código do Convite" error={errors.inviteCode}>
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
          className="min-h-14 sm:min-h-16 px-5 py-3.5 text-center font-semibold text-xl sm:text-2xl uppercase tracking-[0.28em] placeholder:font-normal placeholder:tracking-[0.18em] placeholder:text-base sm:placeholder:text-lg border-outline-variant/60"
        />
      </RequiredFormField>

      <p className="font-body-sm text-body-sm text-on-surface-variant text-center">
        * Campo obrigatório
      </p>
    </RsvpFieldset>
  );
}
