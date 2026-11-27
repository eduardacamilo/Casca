import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const alertVariants = cva(
  "group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm in-[.ds-educaui]:rounded-[0.75rem] in-[.ds-educaui]:px-4 in-[.ds-educaui]:py-3 in-[.ds-educaui]:has-[>svg]:gap-x-4 in-[.ds-educaui]:*:[svg:not([class*='size-'])]:size-6 has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive:
          "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current in-[.ds-educaui]:border-transparent in-[.ds-educaui]:bg-error-container in-[.ds-educaui]:text-on-error-container in-[.ds-educaui]:*:data-[slot=alert-description]:text-on-error-container in-[.ds-educaui]:*:[svg]:text-destructive",
        // Tipos do Figma (Alert_Action): Info, Sucesso e Aviso. Cor do container e do texto vêm dos tokens de feedback.
        info: "border-transparent bg-info-container text-on-info-container *:data-[slot=alert-description]:text-on-info-container *:[svg]:text-info",
        success:
          "border-transparent bg-success-container text-on-success-container *:data-[slot=alert-description]:text-on-success-container *:[svg]:text-success",
        warning:
          "border-transparent bg-warning-container text-on-warning-container *:data-[slot=alert-description]:text-on-warning-container *:[svg]:text-warning",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2 right-2", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
