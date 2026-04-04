import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground selection:bg-primary selection:text-primary-foreground flex h-11 w-full min-w-0 rounded-none border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-base text-[var(--text-primary)] shadow-[4px_4px_0px_0px_var(--border-strong)] transition-all outline-none placeholder:text-[var(--text-secondary)] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:translate-x-[1px] focus-visible:translate-y-[1px] focus-visible:shadow-[3px_3px_0px_0px_var(--border-strong)] focus-visible:ring-0",
        "aria-invalid:border-[var(--state-error)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
