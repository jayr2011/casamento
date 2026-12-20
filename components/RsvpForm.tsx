"use client";

import { ArrowRightIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { RsvpContactSection } from "@/components/rsvp/RsvpContactSection";
import { RsvpSuccessState } from "@/components/rsvp/RsvpSuccessState";
import { useRsvpForm } from "@/components/rsvp/useRsvpForm";

export function RsvpForm() {
  const {
    values,
    fullNameRef,
    inviteCodeRef,
    submitted,
    editResponse,
    errors,
    announcement,
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
  } = useRsvpForm();

  if (submitted) {
    return <RsvpSuccessState fullName={values.fullName} onEdit={editResponse} />;
  }

  return (
    <form className="flex flex-col gap-8" noValidate onSubmit={handleSubmit}>
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>

      <RsvpContactSection
        values={values}
        errors={errors}
        fullNameRef={fullNameRef}
        inviteCodeRef={inviteCodeRef}
        onFieldChange={handleFieldChange}
        onFieldBlur={handleFieldBlur}
      />

      <div className="pt-4">
        <Button
          type="submit"
          size="pill"
          className="w-full h-auto whitespace-normal text-center px-5 py-3.5 sm:px-8 sm:py-4 text-label-md sm:text-label-lg uppercase tracking-wide sm:tracking-wider gap-2 sm:gap-3 group"
        >
          <span className="min-w-0 text-balance">
            Confirmar Presença no Casamento
          </span>
          <ArrowRightIcon
            className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1"
            weight="regular"
            aria-hidden="true"
          />
        </Button>
        <p className="text-center font-body-sm text-body-sm text-on-surface-variant mt-3">
          Utilize o código informado no seu convite físico ou digital.
        </p>
      </div>
    </form>
  );
}
