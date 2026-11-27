"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-[#064E3B] text-white hover:bg-[#043D30]",
        destructive: "bg-[#064E3B] text-white hover:bg-[#043D30]",
        outline:
          "border border-[#064E3B]/20 bg-[#064E3B] text-white hover:bg-[#043D30]",
        secondary: "bg-[#0B5D48] text-white hover:bg-[#043D30]",
        ghost: "text-[#123D32] hover:bg-[#0B5D48]/10",
        link: "underline-offset-4 hover:underline text-[#064E3B]",
        gold: "bg-[#064E3B] text-white hover:bg-[#043D30]",
      },
      size: {
        default: "h-10 rounded-lg px-6 py-2",
        sm: "h-9 px-4",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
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
