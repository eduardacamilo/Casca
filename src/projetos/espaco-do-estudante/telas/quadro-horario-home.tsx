import grafismoEscola from '../design-system/ilustracoes/img/grafismo-escola.svg'
import fotoEstudante from '../design-system/ilustracoes/img/foto-estudante.png'

// "Quadro de horário" da Home do Estudante, igual ao Figma ([local] Group_Home_Calendar_ID_Mobile, nó 96862:8740):
// título 16/24 Bold + "Hoje" 16/24 Medium #8B8B97; cartão do dia (304x148, raio 12, padding 12/16) com dia da semana
// 14/20 Bold, número 36/44 e "N eventos" 12/16 #8B8B97; eventos (Card_Events_Types) de 32px, raio 8, padding 4/8,
// título 10/12 Bold e horário/sala 10/12; ao lado, Card_ID_Widget (108x148) com o Grafismo_Escola girado 180° e a foto.
export type EventoDia = { titulo: string; horario: string; sala: string; cor: string }

export function QuadroHorarioHome({ diaSemana, dia, eventos, totalEventos, onAbrirQuadro, onAbrirIdentificacao }: {
  diaSemana: string
  dia: string
  eventos: EventoDia[]
  totalEventos?: number
  onAbrirQuadro?: () => void
  onAbrirIdentificacao?: () => void
}) {
  const total = totalEventos ?? eventos.length
  return <section className="space-y-3">
    <h2 className="flex gap-3 px-4 text-base leading-6 tracking-[0.2px]">
      <span className="font-bold !text-[#15161F]">Quadro de horário</span>
      <span className="font-medium text-[#8B8B97]">Hoje</span>
    </h2>
    {/* Rolagem horizontal do Figma (overflow HORIZONTAL): desliza para o lado e encaixa em cada cartão */}
    <div className="flex h-[148px] snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto overscroll-x-contain px-4 [scrollbar-width:none]">
      <button type="button" onClick={onAbrirQuadro} aria-label={`Quadro de horário de hoje, ${diaSemana} ${dia}, ${total} eventos`}
        className="flex h-[148px] w-[304px] shrink-0 snap-start gap-3 rounded-xl bg-white px-4 py-3 text-left active:scale-[0.99]">
        <span className="flex w-[68px] shrink-0 flex-col justify-between">
          <span className="block">
            <span className="block text-sm leading-5 font-bold tracking-[0.3px] text-[#15161F]">{diaSemana}</span>
            <span className="block text-[36px] leading-[44px] text-[#15161F]">{dia}</span>
          </span>
          <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{total} {total === 1 ? 'evento' : 'eventos'}</span>
        </span>
        <span className="flex w-[192px] flex-col gap-0.5">
          {eventos.slice(0, 3).map((e) => <span key={`${e.titulo}-${e.horario}`} className="block py-0.5">
            <span className="block h-8 rounded-lg px-2 py-1 text-[10px] leading-3 tracking-[0.4px] text-white" style={{ background: e.cor }}>
              <span className="block truncate font-bold">{e.titulo}</span>
              <span className="flex justify-between gap-4"><span className="shrink-0">{e.horario}</span><span className="truncate">{e.sala}</span></span>
            </span>
          </span>)}
        </span>
      </button>
      <button type="button" onClick={onAbrirIdentificacao} className="relative flex h-[148px] w-[108px] shrink-0 snap-start flex-col items-center gap-2 overflow-hidden rounded-xl bg-white p-4 active:scale-[0.99]">
        <img src={grafismoEscola} alt="" aria-hidden width={145} height={145} className="pointer-events-none absolute top-8 -left-[43px] size-[145px] max-w-none rotate-180" />
        <span className="relative w-[88px] text-center text-sm leading-5 font-bold tracking-[0.1px] text-[#15161F]">Identificação Estudantil</span>
        <img src={fotoEstudante} alt="" aria-hidden width={70} height={70} className="relative size-[70px] rounded-full object-cover" />
      </button>
    </div>
  </section>
}
