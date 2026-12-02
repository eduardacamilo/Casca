import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import { AnelIdentificacao, CarteirinhaEstudante, type DadosCarteirinha } from './identificacao'
import type { Instituicao } from './instituicao'
// Seção da vitrine: carteirinha da Identificação Estudantil (registrada em src/projetos/vitrines.ts).
const dados: DadosCarteirinha = { curso: 'Ensino médio', nome: 'Talya Fernandes', matricula: '123321', cpf: '123.456.789-70', validade: '11/02/2030' }
export function VitrineIdentificacao() {
  const [instituicao, setInstituicao] = useState<Instituicao>('sesi')
  const [escuro, setEscuro] = useState(false)
  const [etapa, setEtapa] = useState<0 | 1 | 2 | 3>(3)
  const animar = () => { setEtapa(0); [1, 2, 3].forEach((e, i) => setTimeout(() => setEtapa(e as 1 | 2 | 3), 150 + 740 * i)) }
  return <div className="flex flex-col gap-6">
    <Bloco titulo="CarteirinhaEstudante" nota="Card_ID_SESI / SENAI / UNISENAI (Variante 3), claro e escuro; Animar = abertura → vidro → conteúdo → anel (Smart animate 0,74 s)">
      <div className="flex flex-wrap gap-2">
        {(['sesi', 'senai', 'unisenai'] as const).map((i) => <Button key={i} variant={instituicao === i ? 'default' : 'outline'} onClick={() => setInstituicao(i)}>{i === 'sesi' ? 'SESI' : i === 'senai' ? 'SENAI' : 'UNI SENAI'}</Button>)}
        <Button variant="outline" onClick={() => setEscuro((v) => !v)}>{escuro ? 'Claro' : 'Escuro'}</Button>
        <Button variant="outline" onClick={animar}>Animar</Button>
      </div>
      <div className={`grid h-[620px] w-[360px] place-items-center rounded-xl ${escuro ? 'bg-[#242429]' : 'bg-[#F2F4F6]'}`}>
        <CarteirinhaEstudante instituicao={instituicao} escuro={escuro} etapa={etapa} dados={{ ...dados, curso: instituicao === 'sesi' ? 'Ensino médio' : instituicao === 'senai' ? 'Técnico em Desenvolvimento de Sistemas' : 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas' }} />
      </div>
    </Bloco>
    <Bloco titulo="AnelIdentificacao" nota="Grafismo Identificação (SESI, SENAI, Uni-Senai): 4 quartos girando sem parar, uma volta a cada 20 s">
      <div className="flex gap-4">{(['sesi', 'senai', 'unisenai'] as const).map((i) => <AnelIdentificacao key={i} instituicao={i} tamanho={96} />)}</div>
    </Bloco>
  </div>
}
