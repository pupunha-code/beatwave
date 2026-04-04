import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-none border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-base text-[var(--text-primary)] shadow-[4px_4px_0px_0px_var(--border-strong)] transition-all outline-none placeholder:text-[var(--text-secondary)] focus-visible:translate-x-[1px] focus-visible:translate-y-[1px] focus-visible:shadow-[3px_3px_0px_0px_var(--border-strong)] focus-visible:ring-0 aria-invalid:border-[var(--state-error)] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
