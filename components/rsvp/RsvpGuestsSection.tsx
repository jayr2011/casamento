"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RsvpFieldset } from "./RsvpFieldset";
import { GUEST_COUNT_OPTIONS } from "./rsvp-config";

interface RsvpGuestsSectionProps {
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}

export function RsvpGuestsSection({
  value,
  disabled,
  onChange,
}: RsvpGuestsSectionProps) {
  return (
    <RsvpFieldset
      legend="3. Número de Convidados"
      disabled={disabled}
      className="space-y-4"
    >
      <div className="space-y-2">
        <Label htmlFor="guests-count" className="block">
          Quantidade de pessoas confirmadas sob o seu convite
        </Label>
        <p
          id="guests-count-hint"
          className="font-body-sm text-body-sm text-on-surface-variant italic"
        >
          * Por favor, selecione apenas pessoas contempladas nominalmente no seu
          convite físico/digital.
        </p>
        <Select value={value} onValueChange={onChange} disabled={disabled}>
          <SelectTrigger
            id="guests-count"
            aria-describedby="guests-count-hint"
            className="min-h-12 rounded-lg"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {GUEST_COUNT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </RsvpFieldset>
  );
}
