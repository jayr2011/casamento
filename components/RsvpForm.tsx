"use client";

import { ArrowRightIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { RsvpContactSection } from "@/components/rsvp/RsvpContactSection";
import { RsvpInviteReview } from "@/components/rsvp/RsvpInviteReview";
import { RsvpSuccessState } from "@/components/rsvp/RsvpSuccessState";
import { useRsvpForm } from "@/components/rsvp/useRsvpForm";

export function RsvpForm() {
  const {
    values,
    inviteCodeRef,
    step,
    invite,
    pendingAction,
    actionError,
    errors,
    announcement,
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
    confirmPresence,
    resetForm,
    returnToInvite,
  } = useRsvpForm();

  const liveRegion = (
    <div className="sr-only" aria-live="polite" aria-atomic="true">
      {announcement}
    </div>
  );

  if (step === "success" && invite) {
    return (
      <>
        {liveRegion}
        <RsvpSuccessState
          guestName={invite.nome}
          onBack={returnToInvite}
          onReset={resetForm}
        />
      </>
    );
  }

  if (step === "review" && invite) {
    return (
      <>
        {liveRegion}
        <RsvpInviteReview
          invite={invite}
          error={actionError}
          isConfirming={pendingAction === "confirm"}
          onConfirm={confirmPresence}
          onUseAnotherCode={resetForm}
        />
      </>
    );
  }

  return (
    <form className="flex flex-col gap-8" noValidate onSubmit={handleSubmit}>
      {liveRegion}

      <RsvpContactSection
        values={values}
        errors={errors}
        inviteCodeRef={inviteCodeRef}
        disabled={pendingAction === "lookup"}
        onFieldChange={handleFieldChange}
        onFieldBlur={handleFieldBlur}
      />

      <div className="pt-4">
        <Button
          type="submit"
          size="pill"
          disabled={pendingAction === "lookup"}
          className="w-full h-auto whitespace-normal text-center px-5 py-3.5 sm:px-8 sm:py-4 text-label-md sm:text-label-lg uppercase tracking-wide sm:tracking-wider gap-2 sm:gap-3 group"
        >
          <span className="min-w-0 text-balance">
            {pendingAction === "lookup"
              ? "Consultando Convite..."
              : "Consultar Convite"}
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
