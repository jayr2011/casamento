"use client";

import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { RsvpFieldset } from "./RsvpFieldset";
import { DIETARY_OPTIONS } from "./rsvp-config";

interface RsvpDietarySectionProps {
  selected: string[];
  disabled: boolean;
  onToggle: (value: string) => void;
}

export function RsvpDietarySection({
  selected,
  disabled,
  onToggle,
}: RsvpDietarySectionProps) {
  return (
    <RsvpFieldset
      legend="4. Restrições Alimentares"
      disabled={disabled}
      className="space-y-4"
    >
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1!">
        Informe o buffet para prepararmos um menu adaptado à sua saúde e
        conforto.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
        {DIETARY_OPTIONS.map((opt) => (
          <label
            key={opt.value}
            htmlFor={`diet-${opt.value}`}
            className={cn(
              "flex items-center gap-2.5 min-h-12 p-3 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors border border-outline-variant/20",
              opt.spanTwo && "col-span-2"
            )}
          >
            <Checkbox
              id={`diet-${opt.value}`}
              disabled={disabled}
              checked={selected.includes(opt.value)}
              onCheckedChange={() => onToggle(opt.value)}
            />
            <span className="font-body-md text-body-md text-on-surface">
              {opt.label}
            </span>
          </label>
        ))}
      </div>
    </RsvpFieldset>
  );
}
