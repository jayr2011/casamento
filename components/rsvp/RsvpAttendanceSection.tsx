"use client";

import { cn } from "@/lib/utils";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { RsvpFieldset } from "./RsvpFieldset";
import { ATTENDANCE_OPTIONS, type Attendance } from "./rsvp-config";

interface RsvpAttendanceSectionProps {
  value: Attendance;
  onChange: (value: Attendance) => void;
}

export function RsvpAttendanceSection({
  value,
  onChange,
}: RsvpAttendanceSectionProps) {
  return (
    <RsvpFieldset
      legend="2. Você irá comparecer?"
      required
      className="space-y-4"
    >
      <RadioGroup
        value={value}
        onValueChange={(nextValue) => onChange(nextValue as Attendance)}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {ATTENDANCE_OPTIONS.map((option) => (
          <label
            key={option.value}
            htmlFor={option.id}
            className={cn(
              "cursor-pointer group flex flex-col p-5 rounded-xl transition-all duration-200 relative overflow-hidden border",
              value === option.value
                ? "bg-surface-container border-primary-container/40 shadow-sm"
                : "bg-surface-container-low border-transparent"
            )}
          >
            <div className="flex items-center justify-end mb-2">
              <RadioGroupItem value={option.value} id={option.id} />
            </div>
            <span className="font-label-lg text-label-lg text-primary font-semibold">
              {option.title}
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              {option.description}
            </span>
          </label>
        ))}
      </RadioGroup>
    </RsvpFieldset>
  );
}
