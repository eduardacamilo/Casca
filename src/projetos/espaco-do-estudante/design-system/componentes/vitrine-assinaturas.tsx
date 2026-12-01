import { Bloco } from '@/pages/vitrine-ui'
import miniatura from '../ilustracoes/img/assinaturas/termo-miniatura.png'
import pagina from '../ilustracoes/img/assinaturas/termo-pagina.png'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { BarraDocumento, CabecalhoDocumento, CartaoDocumentoAssinatura, DialogoAssinar, DialogoBaixar, DialogoSucesso, PaginasDocumento, VazioAssinatura } from './assinaturas'
// Seção da vitrine: componentes da Assinatura de documentos (registrada em src/projetos/vitrines.ts).
const termo = { titulo: 'Rematrícula', ano: '2026', curso: 'Técnico em Desenvolvimento de Sistemas', local: 'Tubarão (SC)', estudante: 'Talya Fernandes - 1809590', miniatura }
export function VitrineAssinaturas() {
  const [dialogo, setDialogo] = useState<'assinar' | 'baixar' | 'sucesso'>()
  return <div className="flex flex-col gap-6">
    <Bloco titulo="DialogoAssinar e DialogoBaixar" nota="Modal - confirmar assinatura (13357), Baixando documento (13370, Loader 20/45/75/100%) e Arquivo baixado! (13374)">
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => setDialogo('assinar')}>Assinar documento</Button>
        <Button variant="outline" onClick={() => setDialogo('baixar')}>Baixar documento</Button>
        <Button variant="outline" onClick={() => setDialogo('sucesso')}>Documento assinado</Button>
      </div>
      <DialogoAssinar aberto={dialogo === 'assinar'} onFechar={() => setDialogo(undefined)} onAssinar={() => setDialogo(undefined)} />
      <DialogoBaixar aberto={dialogo === 'baixar'} onFechar={() => setDialogo(undefined)} />
      <DialogoSucesso aberto={dialogo === 'sucesso'} onFechar={() => setDialogo(undefined)} titulo="Documento assinado!" />
    </Bloco>
    <Bloco titulo="CartaoDocumentoAssinatura" nota="Card_Doc_Image_Title_Local: aguardando assinatura e assinado com data e hora (13313 / 13345)">
      <div className="flex w-[360px] flex-col gap-4 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoDocumentoAssinatura documento={termo} onClick={() => undefined} />
        <CartaoDocumentoAssinatura documento={{ ...termo, assinadoEm: '10/03/2024 às 10:20' }} />
      </div>
    </Bloco>
    <Bloco titulo="VazioAssinatura" nota="Empty_File com título e apoio (13323 / 13334)">
      <div className="w-[360px] rounded-xl bg-[#F2F4F6] pb-6"><VazioAssinatura /></div>
    </Bloco>
    <Bloco titulo="CabecalhoDocumento, PaginasDocumento e BarraDocumento" nota="[template] Modal_Signature (Visualizar documento 13352)">
      <div className="w-[360px] overflow-hidden rounded-xl bg-white">
        <CabecalhoDocumento titulo="Rematricula" onFechar={() => undefined} />
        <div className="h-[300px] overflow-y-auto"><PaginasDocumento paginas={[pagina]} titulo="Rematrícula 2026" /></div>
        <BarraDocumento />
      </div>
    </Bloco>
  </div>
}
