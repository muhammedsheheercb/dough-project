import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva("", {
  variants: {
    variant: {
      cream: "v3-btn v3-btn-cream",
      line: "v3-btn v3-btn-line",
      dark: "v3-btn v3-btn-dark",
      red: "v3-btn v3-btn-red",
      solid: "btn btn-solid",
      ghost: "btn btn-ghost",
    },
  },
  defaultVariants: { variant: "cream" },
});

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({
  asChild = false,
  className,
  variant,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";
  return (
    <Component
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}
