"use client";

import * as React from "react";
import { cn } from "@/components/ui/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "cyan" | "emerald" | "ghost" | "outline";
  size?: "default" | "sm" | "lg";
}

const Button: React.ForwardRefExoticComponent<
  ButtonProps & React.RefAttributes<HTMLButtonElement>
> = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const variants = {
      default:
        "bg-[#06b6d4] text-[#090d16] hover:bg-[#0891b2] shadow-[0_0_20px_rgba(6,182,212,0.35)]",
      cyan: "bg-[#06b6d4] text-[#090d16] hover:bg-[#0891b2]",
      emerald:
        "bg-[#10b981] text-[#090d16] hover:bg-[#059669] shadow-[0_0_20px_rgba(16,185,129,0.35)]",
      ghost: "bg-transparent text-[#e2e8f0] hover:bg-[#1e293b]",
      outline: "border border-[#06b6d4]/50 text-[#06b6d4] hover:bg-[#06b6d4]/10",
    };
    const sizes = {
      default: "h-11 px-6 py-2",
      sm: "h-9 px-4",
      lg: "h-12 px-8 py-3",
    };
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
