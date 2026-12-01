import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import imagem from '../ilustracoes/img/documentos/manual-do-estudante.png'
import certificado from '../ilustracoes/img/certificados/certificado-final.png'
import evento from '../ilustracoes/img/certificados/participacao-de-evento.png'
import { CartaoArquivo, CartaoArquivoMiniatura, CartaoPasta, SeletorCurso, VisualizadorArquivo } from './documentos'
// Seção da vitrine: componentes de Documentos e Certificados (registrada em src/projetos/vitrines.ts).
export function VitrineDocumentos() {
  const [aberto, setAberto] = useState<'documento' | 'certificado'>()
  return <div className="flex flex-col gap-6">
    <Bloco titulo="CartaoPasta" nota="Card_File_Folder, Type=Vertical Folder ([template] Documentos, 7263)">
      <div className="flex w-[360px] gap-4 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoPasta titulo="Manual do Estudante" onClick={() => undefined} />
        <CartaoPasta titulo="Calendário Acadêmico" onClick={() => undefined} />
      </div>
    </Bloco>
    <Bloco titulo="CartaoArquivo" nota="Card_File_Folder, Type=File Container (Documentos, 7274)">
      <div className="w-[360px] rounded-xl bg-[#F2F4F6] px-4 py-3">
        <CartaoArquivo titulo="Manual do Estudante" data="01/08/2024" tamanho="80 KB" onClick={() => setAberto('documento')} />
      </div>
    </Bloco>
    <Bloco titulo="SeletorCurso e CartaoArquivoMiniatura" nota="Seletor do curso (com caixa e sem caixa, estado vazio) e Card_Arquivo_Date_Size (Certificados, 7313 / 7315)">
      <div className="flex w-[360px] flex-col gap-4 rounded-xl bg-[#F2F4F6] p-4">
        <SeletorCurso curso="SENAI - Técnico em Desenvolvimento de Sistemas" detalhe="T DESI 2023/1 N1- 123123123" onClick={() => undefined} />
        <SeletorCurso curso="SENAI - Técnico em Desenvolvimento de Sistemas" detalhe="T DESI 2023/1 N1- 123123123" caixa={false} onClick={() => undefined} />
        <div className="flex flex-wrap gap-2">
          <CartaoArquivoMiniatura titulo="Certificado Final" data="01/09/2024" tamanho="150 KB" miniatura={certificado} onClick={() => setAberto('certificado')} />
          <CartaoArquivoMiniatura titulo="Participação de Evento" data="15/10/2024" tamanho="130 KB" miniatura={evento} onClick={() => setAberto('certificado')} />
        </div>
      </div>
    </Bloco>
    <Bloco titulo="VisualizadorArquivo" nota="ModalView_Image_File_Types: Tipo=Default (Documentos 7288) e Botão de ação com &quot;Enviar por e-mail&quot; (Certificados 7294); baixar simulado">
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => setAberto('documento')}>Documento</Button>
        <Button variant="outline" onClick={() => setAberto('certificado')}>Certificado (com ação)</Button>
      </div>
      <VisualizadorArquivo arquivo={aberto === 'documento' ? { titulo: 'Manual do estudante', imagem, nomeDownload: 'Manual do Estudante.png' } : undefined} onFechar={() => setAberto(undefined)} />
      <VisualizadorArquivo arquivo={aberto === 'certificado' ? { titulo: 'Certificado Final', imagem: certificado, nomeDownload: 'Certificado Final.png' } : undefined} onFechar={() => setAberto(undefined)} ajuste="contain" acao={{ rotulo: 'Enviar por e-mail' }} />
    </Bloco>
  </div>
}
