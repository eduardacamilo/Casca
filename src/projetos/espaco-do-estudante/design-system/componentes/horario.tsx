import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import IconSchedule from '~icons/material-symbols/schedule-outline'

// Seletor de horário do EducaUI (Figma Time pickers → Keyboard picker, 24 horas): cartão branco com raio 28px,
// título 12/16 Medium #444655, hora e minuto em caixas de 96x72 com números 57/64 (campo em foco em Primary Fixed com
// contorno na cor principal), separador ":" e ações Cancelar / OK. O relógio (Dial picker) não foi reproduzido.
// Use dentro de um Dialog ou de uma folha.
const doisDigitos = (n: number) => String(n).padStart(2, '0')

function CaixaNumero({ rotulo, valor, max, onChange }: { rotulo: string; valor: number; max: number; onChange: (v: number) => void }) {
  const [texto, setTexto] = useState(doisDigitos(valor))
  return <label className="flex flex-col gap-1.5">
    <input inputMode="numeric" aria-label={rotulo} value={texto} maxLength={2}
      onChange={(event) => { const t = event.target.value.replace(/\D/g, '').slice(0, 2); setTexto(t); const n = Number(t); if (t !== '' && n <= max) onChange(n) }}
      onBlur={() => setTexto(doisDigitos(Math.min(max, Number(texto) || 0)))}
      onFocus={(event) => event.target.select()}
      className="h-[72px] w-24 rounded-lg bg-[#E1E3E5] text-center text-[57px] leading-[64px] text-[#15161F] outline-none focus:bg-[var(--edu-p-100)] focus:text-[var(--edu-p-1000)] focus:ring-2 focus:ring-primary" />
    <span className="text-xs leading-4 text-[#444655]">{rotulo}</span>
  </label>
}

export function SeletorHorario({ valor = '08:00', onConfirmar, onCancelar, titulo = 'Selecionar horário' }: { valor?: string; onConfirmar: (horario: string) => void; onCancelar?: () => void; titulo?: string }) {
  const [h0, m0] = valor.split(':').map(Number)
  const [hora, setHora] = useState(h0 || 0)
  const [minuto, setMinuto] = useState(m0 || 0)
  return <div className="w-[264px] rounded-[28px] bg-white shadow-[0_2px_6px_2px_rgb(0_0_0/0.15),0_1px_2px_rgb(0_0_0/0.3)]">
    <p className="px-6 pt-6 pb-5 text-xs leading-4 font-medium text-[#444655]">{titulo}</p>
    <div className="flex items-start justify-center gap-0 px-6">
      <CaixaNumero rotulo="Hora" valor={hora} max={23} onChange={setHora} />
      <span aria-hidden className="w-6 text-center text-[57px] leading-[64px] text-[#15161F]">:</span>
      <CaixaNumero rotulo="Minuto" valor={minuto} max={59} onChange={setMinuto} />
    </div>
    <div className="flex items-center justify-between px-3 pt-5 pb-5">
      <span className="grid size-10 place-items-center text-[#444655]" aria-hidden><IconSchedule className={cn('size-6')} /></span>
      <div className="flex gap-2 pr-3">
        {onCancelar && <Button type="button" variant="ghost" onClick={onCancelar}>Cancelar</Button>}
        <Button type="button" variant="ghost" onClick={() => onConfirmar(`${doisDigitos(hora)}:${doisDigitos(minuto)}`)}>OK</Button>
      </div>
    </div>
  </div>
}
