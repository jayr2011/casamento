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
    declinePresence,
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
          status={invite.status}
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
          pendingAction={
            pendingAction === "confirm" || pendingAction === "decline" ? pendingAction : null
          }
          onConfirm={confirmPresence}
          onDecline={declinePresence}
          onUseAnotherCode={resetForm}
        />
      </>
    );
  }

  return (
    <form className="flex flex-col gap-6 sm:gap-7" noValidate onSubmit={handleSubmit}>
      {liveRegion}

      <RsvpContactSection
        values={values}
        errors={errors}
        inviteCodeRef={inviteCodeRef}
        disabled={pendingAction === "lookup"}
        onFieldChange={handleFieldChange}
        onFieldBlur={handleFieldBlur}
      />

      <div className="pt-1">
        <Button
          type="submit"
          size="pill"
          disabled={pendingAction === "lookup"}
          className="w-full h-auto whitespace-normal text-center px-6 py-4 sm:px-8 sm:py-4.5 text-label-md sm:text-label-lg uppercase tracking-wide sm:tracking-wider gap-2 sm:gap-3 group"
        >
          <span className="min-w-0 text-balance">
            {pendingAction === "lookup" ? "Consultando Convite..." : "Consultar Convite"}
          </span>
          <ArrowRightIcon
            className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1"
            weight="regular"
            aria-hidden="true"
          />
        </Button>
        <p className="text-center font-body-sm text-body-sm text-on-surface-variant mt-3">
          Você poderá confirmar ou recusar sua presença na próxima etapa.
        </p>
      </div>
    </form>
  );
}
