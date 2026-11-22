import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-label-sm text-label-sm uppercase tracking-widest font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary text-on-primary px-3 py-1",
        secondary:
          "bg-secondary-fixed text-on-secondary-fixed px-3.5 py-1 shadow-sm",
        champagne:
          "bg-secondary-container/60 text-secondary px-3.5 py-1.5 shadow-sm",
        tertiary:
          "bg-tertiary-fixed/50 text-on-tertiary-fixed px-3 py-1 border border-tertiary-fixed-dim/50",
        surface:
          "bg-surface text-on-surface-variant px-4 py-1.5 shadow-sm",
        outline:
          "border border-outline-variant/50 bg-transparent text-on-surface-variant px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: Readonly<BadgeProps>) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
