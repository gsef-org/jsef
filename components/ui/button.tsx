"use client";

import * as React from "react";
import { cn } from "@/components/ui/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  size?: "default" | "sm";
}

const Button: React.ForwardRefExoticComponent<
  ButtonProps & React.RefAttributes<HTMLButtonElement>
> = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    const variants = {
      primary: "btn--primary",
      secondary: "btn--secondary",
    };
    const sizes = {
      default: "h-[44px] px-4",
      sm: "h-[36px] px-3",
    };
    return (
      <button
        className={cn(
          "btn font-sans text-base leading-none",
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
