"use client";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface RsvpMessageSectionProps {
  value: string;
  onChange: (value: string) => void;
}

export function RsvpMessageSection({
  value,
  onChange,
}: RsvpMessageSectionProps) {
  return (
    <div className="space-y-2">
      <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold block">
        5. Recado Especial
      </span>
      <Label htmlFor="blessing-message" className="block">
        Deixe um recado com carinho para os noivos Jair &amp; Aimée
      </Label>
      <Textarea
        id="blessing-message"
        name="message"
        rows={4}
        enterKeyHint="done"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Escreva seus votos de amor, conselhos ou recordações queridas..."
      />
    </div>
  );
}
