import { useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import icone from '../ilustracoes/img/pendencias/pendencia-documentacao.svg'
import { CabecalhoCursoDoc, CabecalhoTela, CartaoCursoPendencia, CartaoDocumento, EscolherArquivos, LinhaDoTempoStatus, SelecaoTipo } from './pendencias'
// Seção da vitrine: componentes da Pendência de Documentação (registrada em src/projetos/vitrines.ts).
export function VitrinePendencias() {
  const [tipo, setTipo] = useState<string | undefined>()
  const [arquivos, setArquivos] = useState<{ nome: string; tamanho: string }[]>([])
  return <div className="flex flex-col gap-6">
    <Bloco titulo="CabecalhoTela e CartaoCursoPendencia" nota="Header_Destaque_Tela e Card_Course_Type_Status (Pendência de Documentação - 1, 77124)">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CabecalhoTela icone={icone} titulo="Pendência de Documentação" descricao="Envie os documentos solicitados e acompanhe o fluxo." />
        <CartaoCursoPendencia situacao="Pendente (4)" esquema="aviso" curso="Técnico em Desenvolvimento de Sistemas" matricula="123123" onClick={() => undefined} />
      </div>
    </Bloco>
    <Bloco titulo="CabecalhoCursoDoc e CartaoDocumento" nota="Header_Course_Performance sem abas e List_UC_Item_Info com o aviso de reprovação (Doc Pendente 1, 77155)">
      <div className="w-[360px] overflow-hidden rounded-xl bg-white">
        <CabecalhoCursoDoc curso="Técnico em Desenvolvimento de Sistemas" matricula="Matrícula 1809590" tipo="Ensino Técnico Integrado" />
        <div className="space-y-3 p-4">
          <CartaoDocumento titulo="Comprovante de identidade do aluno" situacao="Pendente" reprovacoes={1} onClick={() => undefined} />
          <CartaoDocumento titulo="Comprovante de Vacinação" situacao="Aprovado" onClick={() => undefined} />
        </div>
      </div>
    </Bloco>
    <Bloco titulo="LinhaDoTempoStatus, SelecaoTipo e EscolherArquivos" nota="Histórico de status (ver mais/menos, olho), Dropdown - Tipo do documento e Dropzone (Doc Pendente 2, 77182)">
      <div className="w-[360px] space-y-4 rounded-xl bg-white p-4">
        <LinhaDoTempoStatus onVer={() => undefined} eventos={[{ id: 'r', titulo: 'Documento reprovado', quando: '25/09/26 ás 18:30', autor: 'Secretaria', tipo: 'reprovado', atual: true, detalhe: { titulo: 'Documento reprovado', data: '25/09/2026', arquivo: 'Doc reprovado' } }, { id: 'e', titulo: 'Documento enviado', quando: '20/09/26 às 09:40', autor: 'Estudante', tipo: 'ok' }, { id: 's', titulo: 'Documento solicitado', quando: '18/09/26 às 13:00', autor: 'Secretaria', tipo: 'ok' }, { id: 'x', titulo: 'Em análise', quando: '19/09/26 às 08:20', autor: 'Secretaria', tipo: 'ok' }]} />
        <SelecaoTipo valor={tipo} opcoes={['RG estudante', 'CPF estudante', 'CNH estudante', 'Passaporte/RNE estudante']} onChange={setTipo} />
        <EscolherArquivos arquivos={arquivos} onChange={setArquivos} />
      </div>
    </Bloco>
  </div>
}
