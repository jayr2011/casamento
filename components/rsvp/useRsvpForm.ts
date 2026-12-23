"use client";

import { useEffect, useRef, useState } from "react";
import type { SubmitEvent } from "react";
import { fetchInvite, updateInvitePresence, type Invite } from "./rsvp-api";
import {
  normalizeInviteCode,
  validateField,
  type DirtyFields,
  type FieldErrors,
  type RequiredField,
  type RsvpValues,
} from "./rsvp-config";

export type RsvpStep = "code" | "review" | "success";
export type RsvpPendingAction = "confirm" | "decline";
type PendingAction = "lookup" | RsvpPendingAction | null;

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
  const autoLookupRef = useRef(false);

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

  async function lookupInvite(normalizedCode: string) {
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

  useEffect(() => {
    if (autoLookupRef.current) return;
    autoLookupRef.current = true;

    const codigoUrl = new URLSearchParams(window.location.search).get("codigo");
    if (!codigoUrl) return;

    const normalizedCode = normalizeInviteCode(codigoUrl);
    if (validateField("inviteCode", normalizedCode)) return;

    setValues({ inviteCode: normalizedCode });
    setDirty({ inviteCode: true });
    void lookupInvite(normalizedCode);
  }, []);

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

    await lookupInvite(normalizedCode);
  }

  async function submitPresence(confirmado: boolean) {
    if (!invite || pendingAction) return;

    setPendingAction(confirmado ? "confirm" : "decline");
    setActionError(undefined);
    clearAnnouncement();

    try {
      const updatedInvite = await updateInvitePresence(invite.codigo, confirmado);
      setInvite(updatedInvite);
      setStep("success");
      scheduleAnnouncement(
        confirmado
          ? `Presença confirmada para ${updatedInvite.nome}.`
          : `Recusa de presença registrada para ${updatedInvite.nome}.`,
      );
    } catch (error) {
      const message = errorMessage(error);
      setActionError(message);
      scheduleAnnouncement(message);
    } finally {
      setPendingAction(null);
    }
  }

  function confirmPresence() {
    return submitPresence(true);
  }

  function declinePresence() {
    return submitPresence(false);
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
    declinePresence,
    resetForm,
    returnToInvite,
  };
}
