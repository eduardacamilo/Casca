import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import { BarraTopoApp, CabecalhoDesempenho, CartaoCurso, DialogoPeriodo, FolhaPeriodo, SeletorPeriodo, usePeriodo } from './desempenho'
// Seção da vitrine: componentes de Desempenho (registrada em src/projetos/vitrines.ts).
const abas = [{ id: 'boletim', rotulo: 'Boletim' }, { id: 'notas', rotulo: 'Notas' }, { id: 'frequencia', rotulo: 'Frequência' }, { id: 'plano', rotulo: 'Plano de Ensino' }]
export function VitrineDesempenho() {
  const [aba, setAba] = useState('boletim')
  const periodo = usePeriodo()
  const [dialogo, setDialogo] = useState(false)
  return <div className="space-y-6">
    <Bloco titulo="BarraTopoApp (Top_App_Bar + Header_Types Tipo=11)" nota="clara (#F2F4F6) e inversa (cor principal); fica fixa no topo">
      <div className="w-[360px] space-y-2 overflow-hidden rounded-xl"><BarraTopoApp titulo="Desempenho" onVoltar={() => undefined} /><BarraTopoApp titulo="Desempenho" cor="inversa" onVoltar={() => undefined} /></div>
    </Bloco>
    <Bloco titulo="CartaoCurso (Card_Course_Type_Status)" nota="situação, curso, modalidade e matrícula">
      <div className="w-[360px] rounded-xl bg-[#F2F4F6] p-4"><CartaoCurso curso={{ situacao: 'Matriculado', curso: 'Técnico em Desenvolvimento de Sistemas', modalidade: 'Ensino médio integrado', matricula: '123123' }} /></div>
    </Bloco>
    <Bloco titulo="CabecalhoDesempenho e AbasPrimarias (Header_Course_Performance, Primary tabs Inverse)" nota="dados do curso com Icon_Circle e abas que deslizam; inativas a 60%">
      <div className="w-[360px] overflow-hidden rounded-xl"><CabecalhoDesempenho curso={{ situacao: 'Matriculado', curso: 'Técnico em Desenvolvimento de Sistemas', turma: 'Turma - T TDES 2024/1 M1', tipo: 'Ensino Técnico Integrado', matricula: 'Matrícula 1809590' }} abas={abas} aba={aba} onAba={setAba} /></div>
    </Bloco>
    <Bloco titulo="SeletorPeriodo, FolhaPeriodo e DialogoPeriodo" nota="Modal sheet - Período (raio 16, radio) e Modal - Período (diálogo de 328px)">
      <div className="flex w-[360px] items-center justify-between rounded-xl bg-[#F2F4F6] p-4">
        <SeletorPeriodo rotulo={periodo.periodo ?? 'Período'} onClick={periodo.abrir} />
        <Button type="button" variant="outline" size="sm" onClick={() => setDialogo(true)}>Selecione o período</Button>
      </div>
      <FolhaPeriodo aberto={periodo.aberta} onFechar={periodo.fechar} periodos={['1º Trimestre', '2º Trimestre']} valor={periodo.periodo} onEscolher={periodo.escolher} />
      <DialogoPeriodo aberto={dialogo} onFechar={() => setDialogo(false)} periodos={['1º Trimestre', '2º Trimestre']} onEscolher={() => setDialogo(false)} />
    </Bloco>
  </div>
}
