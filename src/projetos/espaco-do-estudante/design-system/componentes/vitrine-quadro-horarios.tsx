import { useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import { BlocoSemAula, CabecalhoQuadro, CalendarioMes, CartaoAula, FolhaCursosQuadro, type AulaQuadro } from './quadro-horarios'
// Seção da vitrine: componentes do Quadro de horários (registrada em src/projetos/vitrines.ts).
const aula: AulaQuadro = { id: 'v1', inicio: '07:00', fim: '08:00', cor: 'amarelo', titulo: 'UC: Ciências Humanas e Sociais Aplicadas', local: 'Local: TJ - LABINFO - 01 OK', docente: 'Carlos Roberto da Silva Filho', horario: 'Local', encontro: 'Presencial', encontroNoCartao: true, tipo: 'presencial', modalidade: 'Ensino Médio Integrado', sala: 'TJ - LABINFO - 01 OK', polo: 'Unidade Florianópolis', observacao: '', curso: 'emi' }
export function VitrineQuadroHorarios() {
  const hoje = new Date()
  const [dia, setDia] = useState(hoje)
  const [cursos, setCursos] = useState(['tec', 'emi'])
  const [folha, setFolha] = useState(false)
  const domingo = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - hoje.getDay())
  const dias = Array.from({ length: 7 }, (_, i) => ({ data: new Date(domingo.getFullYear(), domingo.getMonth(), domingo.getDate() + i), abreviacao: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][i] }))
  return <div className="flex flex-col gap-6">
    <Bloco titulo="CabecalhoQuadro, CartaoAula e BlocoSemAula" nota="Quadro do dia (96862:7668) e dia sem aula (96862:7710)">
      <div className="relative h-[330px] w-[360px] overflow-hidden rounded-xl bg-white">
        <CabecalhoQuadro titulo="Terça 6 de Setembro" dias={dias} selecionado={dia.getDay()} onSelecionar={(i) => setDia(dias[i].data)} onVoltar={() => undefined} />
        <CartaoAula aula={aula} top={200} altura={105} />
        <BlocoSemAula top={140} altura={40} />
      </div>
    </Bloco>
    <Bloco titulo="CalendarioMes e FolhaCursosQuadro" nota="Variante Expand do Resume_Full_Calendar (97578:96475) e Modal Cursos em exibição (96862:7827)">
      <div className="w-[360px] rounded-xl bg-[#F2F4F6] pb-3"><CalendarioMes mes={new Date(hoje.getFullYear(), hoje.getMonth(), 1)} selecionado={dia} hoje={hoje} eventosDoDia={(d) => (d.getDay() === 0 || d.getDay() === 6 ? 0 : 3)} onMes={() => undefined} onSelecionar={setDia} onFechar={() => undefined} /></div>
      <button type="button" onClick={() => setFolha(true)} className="h-10 rounded-full border px-4 text-sm font-medium">Abrir Cursos</button>
      <FolhaCursosQuadro aberto={folha} onFechar={() => setFolha(false)} cursos={[{ id: 'tec', titulo: 'Técnico em Desenvolvimento de Sistemas', apoio: 'Ensino Médio Integrado - SENAI' }, { id: 'emi', titulo: 'Ensino Médio Integrado', apoio: 'Técnico em Desenvolvimento de Sistemas - SESI' }]} selecionados={cursos} onChange={setCursos} />
    </Bloco>
  </div>
}
