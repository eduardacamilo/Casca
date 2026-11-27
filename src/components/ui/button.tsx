import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background text-primary hover:bg-muted hover:text-primary aria-expanded:bg-muted aria-expanded:text-primary dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        "outline-black":
          "border-border bg-background text-black hover:bg-muted hover:text-black aria-expanded:bg-muted aria-expanded:text-black dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        // Neutral (Figma: Filled, Priority=Neutral): On Surface Variant com texto da cor de fundo da página.
        neutral: "bg-on-surface-variant text-background hover:bg-on-surface-variant/90",
        secondary:
          "border-secondary bg-transparent text-secondary-foreground hover:bg-transparent aria-expanded:bg-transparent aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:border-destructive focus-visible:ring-destructive/30",
        "destructive-outline":
          "border-border bg-background text-destructive hover:bg-muted hover:text-destructive aria-expanded:bg-muted aria-expanded:text-destructive dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        "destructive-ghost":
          "text-destructive hover:bg-destructive/10 hover:text-destructive focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 rounded-lg px-6 text-base has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// Botão desabilitado sempre explica o que está pendente num tooltip (motivo; sem motivo, texto genérico).
// O tooltip fica num invólucro porque o botão desabilitado não recebe o mouse. semTooltip: quem já trata (ex.: RowAction).
function Button({
  className,
  variant = "default",
  size = "default",
  motivo,
  semTooltip,
  tooltip,
  title,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants> & { motivo?: string; semTooltip?: boolean; tooltip?: React.ReactNode }) {
  const botao = (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      title={tooltip ? undefined : title}
      {...props}
    />
  )
  if (semTooltip) return botao
  if (!props.disabled) {
    if (!tooltip) return botao
    return (
      <Tooltip>
        <TooltipTrigger render={botao} />
        <TooltipContent>{tooltip}</TooltipContent>
      </Tooltip>
    )
  }
  return (
    <Tooltip>
      <TooltipTrigger render={<span tabIndex={0} className="inline-flex cursor-not-allowed" />}>{botao}</TooltipTrigger>
      <TooltipContent>{motivo ?? tooltip ?? "Indisponível no momento"}</TooltipContent>
    </Tooltip>
  )
}

export { Button, buttonVariants }
