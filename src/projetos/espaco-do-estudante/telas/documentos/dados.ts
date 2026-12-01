import imagemManual from '../../design-system/ilustracoes/img/documentos/manual-do-estudante.png'
import imagemCalendario from '../../design-system/ilustracoes/img/documentos/calendario-academico.png'

// Documentos disponibilizados pela instituição (Figma ↳ Estudante › Documentos, nó 96862:7262): duas pastas com um
// arquivo cada, como no Figma. `tituloBarra` é o título da barra no quadro da pasta: o Figma mostra "Manual do
// estudante" nos dois quadros e assim ficou (decisão do plano); `tituloVisualizador` e `imagem` vêm do visualizador
// (ModalView_Image_File_Types 7288 / 7290, imagens exportadas do Figma).
export type ArquivoDocumento = { id: string; titulo: string; data: string; tamanho: string; tituloVisualizador: string; imagem: string }
export type PastaDocumentos = { id: string; titulo: string; tituloBarra: string; arquivos: ArquivoDocumento[] }

export const pastasDocumentos: PastaDocumentos[] = [
  { id: 'manual', titulo: 'Manual do Estudante', tituloBarra: 'Manual do estudante', arquivos: [
    { id: 'manual', titulo: 'Manual do Estudante', data: '01/08/2024', tamanho: '80 KB', tituloVisualizador: 'Manual do estudante', imagem: imagemManual },
  ] },
  { id: 'calendario', titulo: 'Calendário Acadêmico', tituloBarra: 'Manual do estudante', arquivos: [
    { id: 'calendario', titulo: 'Calendário Acadêmico', data: '01/08/2024', tamanho: '100 KB', tituloVisualizador: 'Calendário acadêmico', imagem: imagemCalendario },
  ] },
]
