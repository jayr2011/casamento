"use client";

import { ArrowRightIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RsvpAttendanceSection } from "@/components/rsvp/RsvpAttendanceSection";
import { RsvpContactSection } from "@/components/rsvp/RsvpContactSection";
import { RsvpDietarySection } from "@/components/rsvp/RsvpDietarySection";
import { RsvpGuestsSection } from "@/components/rsvp/RsvpGuestsSection";
import { RsvpMessageSection } from "@/components/rsvp/RsvpMessageSection";
import { RsvpSuccessState } from "@/components/rsvp/RsvpSuccessState";
import { useRsvpForm } from "@/components/rsvp/useRsvpForm";

export function RsvpForm() {
  const {
    contact,
    fullNameRef,
    whatsappRef,
    emailRef,
    attendance,
    setAttendance,
    guestsCount,
    setGuestsCount,
    diets,
    toggleDiet,
    message,
    setMessage,
    submitted,
    editResponse,
    errors,
    announcement,
    isNotAttending,
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
  } = useRsvpForm();

  if (submitted) {
    return (
      <RsvpSuccessState
        fullName={contact.fullName}
        attendance={attendance}
        onEdit={editResponse}
      />
    );
  }

  return (
    <form className="flex flex-col gap-8" noValidate onSubmit={handleSubmit}>
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>

      <RsvpContactSection
        values={contact}
        errors={errors}
        fullNameRef={fullNameRef}
        whatsappRef={whatsappRef}
        emailRef={emailRef}
        onFieldChange={handleFieldChange}
        onFieldBlur={handleFieldBlur}
      />

      <Separator className="bg-surface-container" />

      <RsvpAttendanceSection value={attendance} onChange={setAttendance} />

      <RsvpGuestsSection
        value={guestsCount}
        disabled={isNotAttending}
        onChange={setGuestsCount}
      />

      <Separator className="bg-surface-container" />

      <RsvpDietarySection
        selected={diets}
        disabled={isNotAttending}
        onToggle={toggleDiet}
      />

      <Separator className="bg-surface-container" />

      <RsvpMessageSection value={message} onChange={setMessage} />

      <div className="pt-4">
        <Button
          type="submit"
          size="pill"
          className="w-full py-4 h-auto px-8 uppercase tracking-wider shadow-[0_8px_24px_rgba(90,29,34,0.22)] hover:shadow-[0_12px_28px_rgba(191,176,101,0.35)] gap-3 group"
        >
          <span>Confirmar Presença no Casamento</span>
          <ArrowRightIcon
            className="h-5 w-5 transition-transform group-hover:translate-x-1"
            weight="regular"
            aria-hidden="true"
          />
        </Button>
        <p className="text-center font-body-sm text-body-sm text-on-surface-variant mt-3">
          Você receberá um comprovante de confirmação no seu e-mail cadastrado.
        </p>
      </div>
    </form>
  );
}
