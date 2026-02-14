import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold",
  {
    variants: {
      variant: {
        default: "bg-orange-500 text-white",
        secondary: "bg-gray-100 text-gray-600",
        pending: "bg-amber-50 text-amber-600 ring-1 ring-amber-200/60",
        accepted: "bg-blue-50 text-blue-600 ring-1 ring-blue-200/60",
        completed: "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/60",
        appealed: "bg-red-50 text-red-600 ring-1 ring-red-200/60",
        outline: "text-foreground ring-1 ring-gray-200",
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

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
