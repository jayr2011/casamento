import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "field-auto-size resize-y flex min-h-24 w-full rounded-lg bg-surface-container-low p-4 font-body-md text-[max(1rem,1em)] leading-6 text-on-surface placeholder:text-outline/60 border border-outline-variant/40 transition-all focus-visible:bg-surface-container-lowest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50 focus-visible:border-primary-container disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
