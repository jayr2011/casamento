"use client";

import { useEffect, useRef, useState } from "react";
import type { SubmitEvent } from "react";
import {
  toggleDietaryOption,
  validateField,
  type Attendance,
  type ContactValues,
  type DirtyFields,
  type FieldErrors,
  type RequiredField,
} from "./rsvp-config";

export function useRsvpForm() {
  const [contact, setContact] = useState<ContactValues>({
    fullName: "",
    whatsapp: "",
    email: "",
  });
  const [attendance, setAttendance] = useState<Attendance>("yes");
  const [guestsCount, setGuestsCount] = useState("1");
  const [diets, setDiets] = useState<string[]>(["nenhuma"]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [dirty, setDirty] = useState<DirtyFields>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [announcement, setAnnouncement] = useState("");

  const fullNameRef = useRef<HTMLInputElement>(null);
  const whatsappRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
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

  function handleFieldChange(
    field: RequiredField,
    value: string,
    inputEl?: HTMLInputElement | null
  ) {
    setContact((prev) => ({ ...prev, [field]: value }));
    setDirty((prev) => (prev[field] ? prev : { ...prev, [field]: true }));

    if (errors[field]) {
      const nextError = validateField(field, value, inputEl);
      if (!nextError) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
        clearAnnouncement();
      }
    }
  }

  function handleFieldBlur(
    field: RequiredField,
    value: string,
    inputEl?: HTMLInputElement | null
  ) {
    if (!dirty[field] && !errors[field]) return;

    const nextError = validateField(field, value, inputEl);
    setErrors((prev) => ({ ...prev, [field]: nextError }));

    if (nextError) {
      scheduleAnnouncement(nextError);
    } else {
      clearAnnouncement();
    }
  }

  function toggleDiet(value: string) {
    setDiets((prev) => toggleDietaryOption(prev, value));
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextErrors: FieldErrors = {
      fullName: validateField("fullName", contact.fullName),
      whatsapp: validateField("whatsapp", contact.whatsapp),
      email: validateField("email", contact.email, emailRef.current),
    };

    setDirty({ fullName: true, whatsapp: true, email: true });
    setErrors(nextErrors);

    if (nextErrors.fullName) {
      fullNameRef.current?.focus();
      return;
    }
    if (nextErrors.whatsapp) {
      whatsappRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }

    clearAnnouncement();
    setSubmitted(true);
  }

  return {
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
    editResponse: () => setSubmitted(false),
    errors,
    announcement,
    isNotAttending: attendance === "no",
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
  };
}
