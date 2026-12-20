"use client";

import { useEffect, useRef, useState } from "react";
import type { SubmitEvent } from "react";
import {
  validateField,
  type DirtyFields,
  type FieldErrors,
  type RequiredField,
  type RsvpValues,
} from "./rsvp-config";

export function useRsvpForm() {
  const [values, setValues] = useState<RsvpValues>({
    fullName: "",
    inviteCode: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const [dirty, setDirty] = useState<DirtyFields>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [announcement, setAnnouncement] = useState("");

  const fullNameRef = useRef<HTMLInputElement>(null);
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
    setValues((prev) => ({ ...prev, [field]: value }));
    setDirty((prev) => (prev[field] ? prev : { ...prev, [field]: true }));

    if (errors[field]) {
      const nextError = validateField(field, value);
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

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextErrors: FieldErrors = {
      fullName: validateField("fullName", values.fullName),
      inviteCode: validateField("inviteCode", values.inviteCode),
    };

    setDirty({ fullName: true, inviteCode: true });
    setErrors(nextErrors);

    if (nextErrors.fullName) {
      fullNameRef.current?.focus();
      return;
    }
    if (nextErrors.inviteCode) {
      inviteCodeRef.current?.focus();
      return;
    }

    clearAnnouncement();
    setSubmitted(true);
  }

  return {
    values,
    fullNameRef,
    inviteCodeRef,
    submitted,
    editResponse: () => setSubmitted(false),
    errors,
    announcement,
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
  };
}
