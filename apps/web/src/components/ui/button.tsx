import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-0 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "border-2 border-[var(--border-strong)] bg-[var(--cta-bg)] text-white shadow-[4px_4px_0px_0px_var(--border-strong)] hover:bg-[var(--cta-hover)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)]",
        destructive:
          "border-2 border-[var(--border-strong)] bg-[var(--state-error)] text-white shadow-[4px_4px_0px_0px_var(--border-strong)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)]",
        outline:
          "border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[4px_4px_0px_0px_var(--border-strong)] hover:bg-[var(--bg-elevated)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)]",
        secondary:
          "border-2 border-[var(--border-strong)] bg-[var(--accent-blue)] text-white shadow-[4px_4px_0px_0px_var(--border-strong)] hover:bg-[var(--accent-blue-hover)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)]",
        ghost:
          "text-[var(--text-primary)] hover:border-2 hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]",
        link: "text-[var(--accent-blue)] border-0 p-0 shadow-none underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-4 py-2 has-[>svg]:px-3",
        sm: "h-9 gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-12 px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
