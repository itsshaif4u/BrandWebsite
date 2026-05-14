import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/src/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-16 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-600 text-white shadow-sm hover:bg-brand-500 hover:shadow-glow active:scale-95",
        secondary:
          "border-2 border-border-main bg-transparent hover:bg-bg-subtle active:scale-95 text-text-main",
        ghost: "hover:bg-bg-subtle text-text-muted hover:text-text-main",
        link: "text-brand-600 underline-offset-8 hover:underline decoration-2",
      },
      size: {
        default: "h-12 px-8 rounded-12",
        sm: "h-10 rounded-8 px-5 text-xs",
        lg: "h-16 rounded-16 px-12 text-lg",
        xl: "h-20 rounded-24 px-14 text-xl",
        icon: "h-11 w-11 rounded-12",
      },
    },
    defaultVariants: {
      variant: "primary",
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
