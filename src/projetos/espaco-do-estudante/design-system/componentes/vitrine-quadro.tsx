import { Bloco } from '@/pages/vitrine-ui'
import { CartaoCalendarioDia, CartaoCalendarioDiaDesktop, CartaoIdentificacao, GrupoQuadroHorario, type Aula } from './quadro-horario'

// Seção da vitrine: quadro de horário e identificação (Figma ↳ Cards, "Cards - Conjunto"). Registrada em src/projetos/vitrines.ts.
const aulas: Aula[] = [
  { titulo: 'Ciências Humanas e Sociais Aplicadas I', horario: '07:10', sala: 'TJ - LABINFO - 01 OK', cor: '#C73F9E' },
  { titulo: 'Matemática e suas Tecnologias I', horario: '08:10', sala: 'TJ - LABINFO - 01 OK', cor: '#58A04A' },
  { titulo: 'Mundo do Trabalho', horario: '09:10', sala: 'TJ - LABINFO - 01 OK', cor: 'var(--edu-realce)' },
]

export function VitrineQuadro() {
  return <div className="space-y-6">
    <Bloco titulo="GrupoQuadroHorario (Group_Home_Calendar_ID_Mobile)" nota="título + faixa com rolagem horizontal e encaixe; arraste para o lado">
      <div className="w-[360px] rounded-xl bg-[#F2F4F6] py-4"><GrupoQuadroHorario diaSemana="Qua" dia="23" aulas={aulas} totalEventos={4} /></div>
    </Bloco>
    <Bloco titulo="CartaoCalendarioDia e CartaoCalendarioDiaDesktop" nota="Card_Calendar_Widget_Date_Event (304x148) e CardDesktop (604x186, minicalendário e +N eventos)">
      <div className="flex flex-wrap items-start gap-4 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoCalendarioDia diaSemana="Qua" dia="23" aulas={aulas} totalEventos={4} />
        <CartaoCalendarioDiaDesktop data={new Date(2026, 5, 22)} aulas={aulas} totalEventos={5} />
      </div>
    </Bloco>
    <Bloco titulo="CartaoIdentificacao (Card_ID_Widget)" nota="instituicao sesi, senai e unisenai × dispositivo mobile e desktop; na Home, segue o curso do perfil">
      <div className="flex flex-wrap items-start gap-4 rounded-xl bg-[#F2F4F6] p-4">
        {(['sesi', 'senai', 'unisenai'] as const).map((i) => <CartaoIdentificacao key={i} instituicao={i} />)}
      </div>
      <div className="grid w-fit gap-3 rounded-xl bg-[#F2F4F6] p-4">
        {(['sesi', 'senai', 'unisenai'] as const).map((i) => <CartaoIdentificacao key={i} instituicao={i} dispositivo="desktop" />)}
      </div>
    </Bloco>
  </div>
}
