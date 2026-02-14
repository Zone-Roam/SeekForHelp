import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.97]",
  {
    variants: {
      variant: {
        default: "bg-orange-500 text-white rounded-2xl shadow-md hover:bg-orange-600",
        secondary: "bg-white text-gray-700 rounded-2xl ring-1 ring-black/[0.06] shadow-sm hover:bg-gray-50",
        destructive: "bg-destructive text-destructive-foreground rounded-2xl hover:bg-destructive/90",
        outline: "border-2 border-gray-200 bg-white text-gray-700 rounded-2xl hover:bg-gray-50",
        ghost: "rounded-xl hover:bg-gray-100 text-gray-600",
        chip: "bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 text-sm font-medium",
        "chip-active": "bg-orange-500 text-white rounded-full text-sm font-medium",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-9 px-3.5 text-sm",
        lg: "h-14 px-8 text-lg",
        icon: "size-10",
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
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
