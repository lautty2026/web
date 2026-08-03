import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "flex h-11 w-full rounded-xl border border-pitch-600 bg-pitch-900 px-4 text-sm text-chalk-100 placeholder:text-chalk-500 outline-none transition-colors focus:border-grass-500 focus:ring-1 focus:ring-grass-500",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
