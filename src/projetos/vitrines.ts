// Seções que cada projeto acrescenta à vitrine do Design System (menu Design System), por id do projeto.
// Separado de registro.ts porque importa componentes React.
import type { ComponentType } from 'react'
import { VitrineIconesEducaUI } from './espaco-do-estudante/design-system/icones/vitrine-icones'
import { VitrineCabecalhos } from './espaco-do-estudante/design-system/componentes/vitrine-cabecalhos'
import { VitrineAbas, VitrineEtapas, VitrineListas } from './espaco-do-estudante/design-system/componentes/vitrine-navegacao'

export type SecaoVitrine = { id: string; titulo: string; nota?: string; Componente: ComponentType }

export const secoesVitrinePorProjeto: Record<string, SecaoVitrine[]> = {
  'espaco-do-estudante': [
    { id: 'cabecalhos-educaui', titulo: 'Cabeçalhos', nota: 'Figma: Nav/Top bars (Top_App_Bar, Header_Types) e Modais (Header_ModalSheet)', Componente: VitrineCabecalhos },
    { id: 'abas-educaui', titulo: 'Abas em pílula', nota: 'Figma: Nav/Tabs → Tab_Nav (basico e destaque, md e sm, com aviso)', Componente: VitrineAbas },
    { id: 'listas-educaui', titulo: 'Listas', nota: 'Figma: Lists → List item 0 / -2 / -4 Density', Componente: VitrineListas },
    { id: 'etapas-educaui', titulo: 'Etapas', nota: 'Figma: Progress indicators → Step_Line, Step_item_Mark, Step_Item_Container, Line_Status_Step_Item', Componente: VitrineEtapas },
    { id: 'icones-educaui', titulo: 'Ícones próprios do EducaUI', nota: 'Figma EducaUI, página Ícones: arquivos, redes, emojis, Highlight Page, Menu, Agenda Digital e ícones com fundo', Componente: VitrineIconesEducaUI },
  ],
}
