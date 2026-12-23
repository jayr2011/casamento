import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RsvpFieldsetProps {
  legend: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

export function RsvpFieldset({
  legend,
  required = false,
  disabled,
  className,
  children,
}: RsvpFieldsetProps) {
  const isToggleable = disabled !== undefined;

  return (
    <fieldset
      disabled={disabled}
      inert={disabled}
      className={cn(
        "border-0 p-0 m-0 min-w-0",
        isToggleable && [
          "transition-opacity duration-200",
          disabled ? "opacity-35" : "opacity-100",
        ],
        className,
      )}
    >
      <legend className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
        {legend}
        {required ? (
          <>
            {" "}
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </>
        ) : null}
      </legend>
      {children}
    </fieldset>
  );
}
