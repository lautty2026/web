import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold tracking-wide transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grass-400 focus-visible:ring-offset-2 focus-visible:ring-offset-pitch-950 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary: "bg-grass-500 text-pitch-950 hover:bg-grass-400 shadow-[0_0_0_1px_rgba(79,190,113,0.4)]",
        secondary: "bg-pitch-700 text-chalk-100 hover:bg-pitch-600 border border-pitch-600",
        ghost: "bg-transparent text-chalk-100 hover:bg-pitch-800",
        gold: "bg-gold-500 text-pitch-950 hover:bg-gold-400",
        danger: "bg-redcard-500 text-chalk-100 hover:bg-red-500",
        outline: "border border-grass-500 text-grass-400 hover:bg-grass-500/10 bg-transparent",
      },
      size: {
        sm: "h-9 px-3 text-xs",
        md: "h-11 px-5",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
    );
  }
);
Button.displayName = "Button";
