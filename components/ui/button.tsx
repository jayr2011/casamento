import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "liquid-glass-btn inline-flex items-center justify-center gap-2 whitespace-nowrap font-label-md text-label-md disabled:pointer-events-none disabled:opacity-50 cursor-pointer [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "liquid-glass-btn-default text-on-primary",
        primary: "liquid-glass-btn-primary text-on-primary",
        gold: "liquid-glass-btn-gold text-on-primary hover:text-on-secondary-fixed",
        secondary: "liquid-glass-btn-secondary text-on-secondary-fixed",
        champagne: "liquid-glass-btn-champagne text-on-surface",
        surface: "liquid-glass-btn-surface text-primary",
        outline: "liquid-glass-btn-outline text-on-surface",
        ghost: "liquid-glass-btn-ghost text-primary",
        icon: "liquid-glass-btn-icon text-primary",
      },
      size: {
        default: "h-10 rounded-xl px-4 py-2",
        sm: "h-9 rounded-lg px-3 text-label-sm",
        lg: "h-12 rounded-xl px-6 py-3 font-label-lg text-label-lg",
        pill: "rounded-full px-6 py-3 font-label-lg text-label-lg",
        icon: "h-11 w-11 rounded-full p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
