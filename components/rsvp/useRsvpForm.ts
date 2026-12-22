"use client";

import { useEffect, useRef, useState } from "react";
import type { SubmitEvent } from "react";
import {
  confirmInvitePresence,
  fetchInvite,
  type Invite,
} from "./rsvp-api";
import {
  normalizeInviteCode,
  validateField,
  type DirtyFields,
  type FieldErrors,
  type RequiredField,
  type RsvpValues,
} from "./rsvp-config";

export type RsvpStep = "code" | "review" | "success";
type PendingAction = "lookup" | "confirm" | null;

function errorMessage(error: unknown) {
  return error instanceof Error && error.message
    ? error.message
    : "Não foi possível concluir a operação agora. Tente novamente.";
}

export function useRsvpForm() {
  const [values, setValues] = useState<RsvpValues>({
    inviteCode: "",
  });
  const [step, setStep] = useState<RsvpStep>("code");
  const [invite, setInvite] = useState<Invite | null>(null);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [actionError, setActionError] = useState<string>();

  const [dirty, setDirty] = useState<DirtyFields>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [announcement, setAnnouncement] = useState("");

  const inviteCodeRef = useRef<HTMLInputElement>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) {
        clearTimeout(announceTimerRef.current);
      }
    };
  }, []);

  function clearAnnouncementTimer() {
    if (announceTimerRef.current) {
      clearTimeout(announceTimerRef.current);
      announceTimerRef.current = null;
    }
  }

  function clearAnnouncement() {
    clearAnnouncementTimer();
    setAnnouncement("");
  }

  function scheduleAnnouncement(text: string) {
    clearAnnouncement();
    announceTimerRef.current = setTimeout(() => {
      setAnnouncement(text);
    }, 500);
  }

  function handleFieldChange(field: RequiredField, value: string) {
    const nextValue = value.toUpperCase();
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    setDirty((prev) => (prev[field] ? prev : { ...prev, [field]: true }));

    if (errors[field]) {
      const nextError = validateField(field, nextValue);
      if (!nextError) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
        clearAnnouncement();
      }
    }
  }

  function handleFieldBlur(field: RequiredField, value: string) {
    if (!dirty[field] && !errors[field]) return;

    const nextError = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: nextError }));

    if (nextError) {
      scheduleAnnouncement(nextError);
    } else {
      clearAnnouncement();
    }
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step !== "code" || pendingAction) return;

    const normalizedCode = normalizeInviteCode(values.inviteCode);
    const nextError = validateField("inviteCode", normalizedCode);

    setDirty({ inviteCode: true });
    setErrors({ inviteCode: nextError });

    if (nextError) {
      inviteCodeRef.current?.focus();
      scheduleAnnouncement(nextError);
      return;
    }

    setPendingAction("lookup");
    clearAnnouncement();

    try {
      const result = await fetchInvite(normalizedCode);
      setValues({ inviteCode: normalizedCode });
      setInvite(result);
      setActionError(undefined);
      setStep("review");
      scheduleAnnouncement(`Convite encontrado para ${result.nome}.`);
    } catch (error) {
      const message = errorMessage(error);
      setErrors({ inviteCode: message });
      scheduleAnnouncement(message);
      inviteCodeRef.current?.focus();
    } finally {
      setPendingAction(null);
    }
  }

  async function confirmPresence() {
    if (!invite || pendingAction) return;

    setPendingAction("confirm");
    setActionError(undefined);
    clearAnnouncement();

    try {
      const updatedInvite = await confirmInvitePresence(invite.codigo);
      setInvite(updatedInvite);
      setStep("success");
      scheduleAnnouncement(`Presença confirmada para ${updatedInvite.nome}.`);
    } catch (error) {
      const message = errorMessage(error);
      setActionError(message);
      scheduleAnnouncement(message);
    } finally {
      setPendingAction(null);
    }
  }

  function resetForm() {
    clearAnnouncement();
    setValues({ inviteCode: "" });
    setInvite(null);
    setStep("code");
    setPendingAction(null);
    setActionError(undefined);
    setDirty({});
    setErrors({});
  }

  function returnToInvite() {
    if (!invite) return;
    clearAnnouncement();
    setActionError(undefined);
    setStep("review");
  }

  return {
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
  };
}
