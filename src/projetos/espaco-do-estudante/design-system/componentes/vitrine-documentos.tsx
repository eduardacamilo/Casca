import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import imagem from '../ilustracoes/img/documentos/manual-do-estudante.png'
import { CartaoArquivo, CartaoPasta, VisualizadorArquivo } from './documentos'
// Seção da vitrine: componentes da área Documentos (registrada em src/projetos/vitrines.ts).
export function VitrineDocumentos() {
  const [aberto, setAberto] = useState(false)
  return <div className="flex flex-col gap-6">
    <Bloco titulo="CartaoPasta" nota="Card_File_Folder, Type=Vertical Folder ([template] Documentos, 7263)">
      <div className="flex w-[360px] gap-4 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoPasta titulo="Manual do Estudante" onClick={() => undefined} />
        <CartaoPasta titulo="Calendário Acadêmico" onClick={() => undefined} />
      </div>
    </Bloco>
    <Bloco titulo="CartaoArquivo" nota="Card_File_Folder, Type=File Container (Documentos, 7274)">
      <div className="w-[360px] rounded-xl bg-[#F2F4F6] px-4 py-3">
        <CartaoArquivo titulo="Manual do Estudante" data="01/08/2024" tamanho="80 KB" onClick={() => setAberto(true)} />
      </div>
    </Bloco>
    <Bloco titulo="VisualizadorArquivo" nota="ModalView_Image_File_Types (7288): tela cheia com título, baixar (simulado) e fechar">
      <Button variant="outline" onClick={() => setAberto(true)}>Abrir visualizador</Button>
      <VisualizadorArquivo arquivo={aberto ? { titulo: 'Manual do estudante', imagem, nomeDownload: 'Manual do Estudante.png' } : undefined} onFechar={() => setAberto(false)} />
    </Bloco>
  </div>
}
