import IconAvancar from '~icons/material-symbols/arrow-forward-ios-rounded'
import IconPessoa from '~icons/material-symbols/person-rounded'
import IconEscola from '~icons/material-symbols/school-rounded'
import { IconeCirculo } from '../icones/icone-educa'
import { Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
// Componentes da Pendência de Documentação (Figma ↳ Estudante › Pendência de Documentação - NOVO, nó 96862:77121):
//   CabecalhoTela        = Header_Destaque_Tela: ícone 48px, título 22/28 e descrição 12/16 (fundo da tela).
//   CartaoCursoPendencia = Card_Course_Type_Status: situação (Tag sm), curso 16/24 Bold, divisória e "Matrícula:".
//   CabecalhoCursoDoc    = Header_Course_Performance sem abas: curso 22/28 Bold, matrícula (person) e tipo (school).
//   CartaoDocumento      = List_UC_Item_Info: contorno, raio 8, título 14/20, situação, seta na cor principal e o
//                          aviso "Documento reprovado" (Alert_Action #FFEBEB com contador vermelho).
export const esquemaDocumento: Record<string, EsquemaEtiqueta> = { Pendente: 'aviso', 'Em análise': 'info', Aprovado: 'positivo', Aprovada: 'positivo', Concluído: 'positivo' }

export function CabecalhoTela({ icone, titulo, descricao }: { icone: string; titulo: string; descricao: string }) {
  return <header className="flex flex-col items-center gap-4 px-4 pb-4 text-center">
    <img src={icone} alt="" className="size-12" />
    <div className="flex flex-col gap-2"><h1 className="text-[22px] leading-7 !font-normal !text-[#15161F]">{titulo}</h1><p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{descricao}</p></div>
  </header>
}

export function CartaoCursoPendencia({ situacao, esquema, curso, matricula, onClick }: { situacao: string; esquema: EsquemaEtiqueta; curso: string; matricula: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full flex-col rounded-xl bg-white px-4 py-3 text-left active:bg-[#F8FAFC]">
    <span className="flex flex-col gap-1 pb-2"><Etiqueta esquema={esquema}>{situacao}</Etiqueta><span className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{curso}</span></span>
    <span className="flex gap-1 border-t border-[#E1E7F8] pt-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><span>Matrícula:</span><span>{matricula}</span></span>
  </button>
}

export function CabecalhoCursoDoc({ curso, matricula, tipo }: { curso: string; matricula: string; tipo: string }) {
  const linha = (icone: typeof IconPessoa, texto: string) => <span className="flex h-6 items-center gap-2"><IconeCirculo icone={icone} estilo="brand" tamanho="sm" /><span className="text-xs leading-4 font-medium tracking-[0.5px] text-white">{texto}</span></span>
  return <div className="flex flex-col gap-2 bg-[var(--edu-p-600)] px-4 pt-[21px] pb-4 text-white">
    <p className="text-[22px] leading-7 font-bold">{curso}</p>
    <div className="flex flex-col gap-1.5">{linha(IconPessoa, matricula)}{linha(IconEscola, tipo)}</div>
  </div>
}

export function CartaoDocumento({ titulo, situacao, reprovacoes, onClick }: { titulo: string; situacao: string; /** Quantas vezes o documento foi reprovado (mostra o aviso). */ reprovacoes?: number; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full flex-col gap-2 rounded-lg border border-[#E1E7F8] bg-white px-4 py-2 text-left active:bg-[#F8FAFC]">
    <span className="flex w-full items-center gap-2">
      <span className="flex min-w-0 flex-1 flex-col gap-1.5"><span className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{titulo}</span><Etiqueta esquema={esquemaDocumento[situacao] ?? 'neutro'}>{situacao}</Etiqueta></span>
      <span aria-hidden className="grid size-[30px] shrink-0 place-items-center text-[var(--edu-p-600)]"><IconAvancar className="size-[18px]" /></span>
    </span>
    {!!reprovacoes && <span className="flex items-center gap-2 rounded-lg bg-[#FFEBEB] px-2 py-1 text-xs leading-4 tracking-[0.4px] text-[#15161F]">
      <span className="grid h-4 min-w-4 place-items-center rounded-full bg-[#D41F1F] px-1 text-[11px] leading-4 font-medium text-white">{reprovacoes}</span>Documento reprovado
    </span>}
  </button>
}
