import * as React from "react";
import { Slot } from "@radix-ui/react-slot"; // allows 'asChild' prop

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "default" | "outline";
}

export function Button({
  className,
  asChild = false,
  variant = "default",
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  const baseStyles =
    "px-4 py-2 rounded-xl font-medium shadow transition inline-flex items-center justify-center";
  const variantStyles =
    variant === "outline"
      ? "border border-slate-300 text-slate-700 hover:bg-slate-100"
      : "bg-blue-600 text-white hover:bg-blue-700";

  return (
    <Comp className={`${baseStyles} ${variantStyles} ${className ?? ""}`} {...props} />
  );
}
