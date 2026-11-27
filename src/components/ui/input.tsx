import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/utils"
import { mascararCnpj } from "@/lib/cnpj"
import { mascararTelefone } from "@/lib/telefone"
import { SeletorData } from "@/components/wf/seletor-data"

// variant="inset": sem contorno próprio, 48px e espaço para o rótulo dentro (usar dentro de <Campo />).
type InputProps = React.ComponentProps<"input"> & { mask?: 'cnpj' | 'telefone'; variant?: 'default' | 'inset' }

function Input({ className, type, placeholder, ref, inputMode, mask, maxLength, onChange, variant = 'default', ...props }: InputProps) {
  const internalRef = React.useRef<HTMLInputElement>(null)
  const [copiado, setCopiado] = React.useState(false)
  const [calendario, setCalendario] = React.useState(false)
  // Campo de data que já nasce em foco (edição inline) abre o calendário; o atraso evita fechar junto com o clique que o criou
  const abrirAoNascer = type === 'date' && !!props.autoFocus && !props.disabled && !props.readOnly
  React.useEffect(() => { if (!abrirAoNascer) return; const id = setTimeout(() => setCalendario(true), 120); return () => clearTimeout(id) }, [abrirAoNascer])
  const [dataInterna, setDataInterna] = React.useState(() => String(props.defaultValue ?? ''))
  const mascara = mask ?? (type === 'tel' || inputMode === 'tel' ? 'telefone' : undefined)
  const copiavel = type === 'email' || mascara === 'telefone'
  const tipoContato = type === 'email' ? 'e-mail' : 'telefone'
  const setRef = (node: HTMLInputElement | null) => {
    internalRef.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }
  return (
    <span
      data-slot="input-shell"
      className="group/input relative inline-flex w-full min-w-0 align-middle"
    >
      <InputPrimitive
        ref={setRef}
        type={type}
        inputMode={mascara === 'cnpj' ? 'numeric' : mascara === 'telefone' ? 'tel' : inputMode}
        maxLength={maxLength ?? (mascara === 'cnpj' ? 18 : mascara === 'telefone' ? 15 : undefined)}
        placeholder={placeholder}
        data-slot="input"
        data-variant={variant}
        className={cn(
          "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        // Padrão do DS no protótipo (html.ds-educaui): cantos 12px, contorno --ds-contorno e foco em --ds-ink; a casca mantém o visual base.
          variant !== 'inset' && 'in-[.ds-educaui]:rounded-campo in-[.ds-educaui]:border-ds-contorno in-[.ds-educaui]:focus-visible:border-ds-ink in-[.ds-educaui]:focus-visible:ring-0 in-[.ds-educaui]:focus-visible:shadow-[inset_0_0_0_1px_var(--color-ds-ink)]',
          variant === 'inset' && 'h-12 rounded-none! border-0 bg-transparent! px-3 pt-[1.125rem] pb-0.5 shadow-none focus-visible:ring-0',
          copiavel && 'pr-16',
          type === 'date' && 'appearance-none pr-10 [&::-webkit-calendar-picker-indicator]:hidden',
          className
        )}
        {...props}
        onClick={(event) => { props.onClick?.(event); if (type === 'date' && !props.disabled && !props.readOnly) setCalendario(true) }}
        onChange={(event) => {
          if (mascara) event.currentTarget.value = mascara === 'cnpj' ? mascararCnpj(event.currentTarget.value) : mascararTelefone(event.currentTarget.value)
          if (type === 'date') setDataInterna(event.currentTarget.value)
          onChange?.(event)
        }}
      />
      {type === 'date' && <SeletorData
        value={props.value === undefined ? dataInterna : String(props.value ?? '')}
        min={typeof props.min === 'string' ? props.min : undefined}
        max={typeof props.max === 'string' ? props.max : undefined}
        disabled={props.disabled || props.readOnly}
        open={calendario}
        onOpenChange={setCalendario}
        label={props['aria-label'] ?? props.id}
        onSelect={(valor) => {
          const alvo = internalRef.current
          if (!alvo) return
          alvo.value = valor
          setDataInterna(valor)
          onChange?.({ target: alvo, currentTarget: alvo } as React.ChangeEvent<HTMLInputElement>)
        }}
      />}
      {copiavel && <button
        type="button"
        aria-label={`Copiar ${tipoContato}`}
        title={`Copiar ${tipoContato}`}
        className="absolute inset-y-1 right-1 rounded-md bg-background px-2 text-xs font-medium text-muted-foreground opacity-0 transition-opacity hover:text-foreground focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-primary group-hover/input:opacity-100 group-focus-within/input:opacity-100 disabled:pointer-events-none"
        disabled={props.disabled}
        onMouseDown={(event) => event.preventDefault()}
        onClick={(event) => {
          event.stopPropagation()
          const valor = internalRef.current?.value.trim()
          if (!valor) return
          void navigator.clipboard.writeText(valor).then(() => {
            setCopiado(true)
            setTimeout(() => setCopiado(false), 1200)
          }).catch(() => {})
        }}
      >{copiado ? 'Copiado' : 'Copiar'}</button>}
    </span>
  )
}

export { Input }
