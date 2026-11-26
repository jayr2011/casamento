"use client";

import type { ReactNode, RefObject } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RsvpFieldset } from "./RsvpFieldset";
import type {
  ContactValues,
  FieldErrors,
  RequiredField,
} from "./rsvp-config";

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
  values: ContactValues;
  errors: FieldErrors;
  fullNameRef: RefObject<HTMLInputElement | null>;
  whatsappRef: RefObject<HTMLInputElement | null>;
  emailRef: RefObject<HTMLInputElement | null>;
  onFieldChange: (
    field: RequiredField,
    value: string,
    inputEl?: HTMLInputElement | null
  ) => void;
  onFieldBlur: (
    field: RequiredField,
    value: string,
    inputEl?: HTMLInputElement | null
  ) => void;
}

export function RsvpContactSection({
  values,
  errors,
  fullNameRef,
  whatsappRef,
  emailRef,
  onFieldChange,
  onFieldBlur,
}: RsvpContactSectionProps) {
  return (
    <RsvpFieldset legend="1. Seus Dados" className="space-y-5">
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1!">
        * Campos obrigatórios
      </p>

      <RequiredFormField
        id="full-name"
        label="Nome Completo do Convidado Principal"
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <RequiredFormField
          id="whatsapp"
          label="Telefone / WhatsApp"
          error={errors.whatsapp}
        >
          <Input
            ref={whatsappRef}
            id="whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            enterKeyHint="next"
            aria-invalid={errors.whatsapp ? "true" : "false"}
            aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
            value={values.whatsapp}
            onChange={(e) => onFieldChange("whatsapp", e.target.value)}
            onBlur={(e) => onFieldBlur("whatsapp", e.target.value)}
            placeholder="(00) 00000-0000"
          />
        </RequiredFormField>

        <RequiredFormField
          id="email"
          label="E-mail de Contato"
          error={errors.email}
        >
          <Input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
            value={values.email}
            onChange={(e) =>
              onFieldChange("email", e.target.value, e.currentTarget)
            }
            onBlur={(e) =>
              onFieldBlur("email", e.target.value, e.currentTarget)
            }
            placeholder="seu.email@exemplo.com"
          />
        </RequiredFormField>
      </div>
    </RsvpFieldset>
  );
}
