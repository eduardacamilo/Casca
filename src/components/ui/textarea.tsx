import * as React from "react"
import { cn } from "@/lib/utils"

// variant="inset": sem contorno próprio e espaço para o rótulo dentro (usar dentro de <Campo />)
function Textarea({ className, variant = "default", ...props }: React.ComponentProps<"textarea"> & { variant?: "default" | "inset" }) {
  return (
    <textarea
      data-slot="textarea"
      data-variant={variant}
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        // Padrão do DS no protótipo (html.ds-educaui): cantos 12px, contorno --ds-contorno e foco em --ds-ink; a casca mantém o visual base.
        variant !== "inset" && "in-[.ds-educaui]:rounded-campo in-[.ds-educaui]:border-ds-contorno in-[.ds-educaui]:focus-visible:border-ds-ink in-[.ds-educaui]:focus-visible:ring-0 in-[.ds-educaui]:focus-visible:shadow-[inset_0_0_0_1px_var(--color-ds-ink)]",
        variant === "inset" && "rounded-none! border-0 bg-transparent! px-3 pt-6 pb-2 shadow-none focus-visible:ring-0",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
