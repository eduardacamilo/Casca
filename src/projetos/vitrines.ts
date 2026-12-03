// Seções que cada projeto acrescenta à vitrine do Design System (menu Design System), por id do projeto.
// Separado de registro.ts porque importa componentes React.
import type { ComponentType } from 'react'
// Espaço do Estudante (EducaUI)
import { VitrineIconesEducaUI } from './espaco-do-estudante/design-system/icones/vitrine-icones'
import { VitrineCabecalhos } from './espaco-do-estudante/design-system/componentes/vitrine-cabecalhos'
import { VitrineAbas, VitrineEtapas, VitrineListas } from './espaco-do-estudante/design-system/componentes/vitrine-navegacao'
import { VitrineBotoes, VitrineCampos, VitrineChips } from './espaco-do-estudante/design-system/componentes/vitrine-acoes'
import { VitrineIlustracoes } from './espaco-do-estudante/design-system/ilustracoes/vitrine-ilustracoes'
import { VitrineBusca, VitrineFlutuantes, VitrineSelecao } from './espaco-do-estudante/design-system/componentes/vitrine-m3'
import { VitrineCarrossel, VitrineHorario, VitrineNavegacaoApp } from './espaco-do-estudante/design-system/componentes/vitrine-navegacao-app'
import { VitrineGrids, VitrineMarca } from './espaco-do-estudante/design-system/marca/vitrine-fundamentos'
import { VitrineQuadro } from './espaco-do-estudante/design-system/componentes/vitrine-quadro'
import { VitrineDesempenho } from './espaco-do-estudante/design-system/componentes/vitrine-desempenho'
import { VitrineFinanceiro } from './espaco-do-estudante/design-system/componentes/vitrine-financeiro'
import { VitrinePerfil } from './espaco-do-estudante/design-system/componentes/vitrine-perfil'
import { VitrinePendencias } from './espaco-do-estudante/design-system/componentes/vitrine-pendencias'
import { VitrineDocumentos } from './espaco-do-estudante/design-system/componentes/vitrine-documentos'
import { VitrineAssinaturas } from './espaco-do-estudante/design-system/componentes/vitrine-assinaturas'
import { VitrineCarteiraTransporte } from './espaco-do-estudante/design-system/componentes/vitrine-carteira-transporte'
import { VitrinePesquisas } from './espaco-do-estudante/design-system/componentes/vitrine-pesquisas'
import { VitrineIdentificacao } from './espaco-do-estudante/design-system/componentes/vitrine-identificacao'
import { VitrineCentralAjuda } from './espaco-do-estudante/design-system/componentes/vitrine-central-ajuda'
import { VitrineQuadroHorarios } from './espaco-do-estudante/design-system/componentes/vitrine-quadro-horarios'
// SENAI BR
import {
  VitrineTipografia,
  VitrineCores,
  VitrineGrids as VitrineGridsSenaiBr,
  VitrineEspacamento,
  VitrineElevacao,
  VitrineRaios,
  VitrineLogoSenai,
  VitrineIcones as VitrineIconesSenaiBr,
  VitrineGradientesHolograficos,
  VitrineGlassmorphism,
} from './senai-br/design-system/fundamentos/vitrine-fundamentos'
import {
  VitrineAlertBox,
  VitrineAvatar,
  VitrineBadges,
  VitrineBotoes as VitrineBotoesSenaiBr,
  VitrineCards,
  VitrineModal,
  VitrineTable,
  VitrineInputs,
  VitrineCheckboxRadio,
} from './senai-br/design-system/componentes/vitrine-componentes'

export type SecaoVitrine = { id: string; titulo: string; nota?: string; Componente: ComponentType; grupo?: string }

export const secoesVitrinePorProjeto: Record<string, SecaoVitrine[]> = {
  'espaco-do-estudante': [
    { id: 'marca-educaui', titulo: 'Marca e imagens', nota: 'Figma: Foundations → Brand e Imagery', Componente: VitrineMarca },
    { id: 'grids-educaui', titulo: 'Grids de layout', nota: 'Figma: Foundations → Grids (Layout breakpoints)', Componente: VitrineGrids },
    { id: 'cabecalhos-educaui', titulo: 'Cabeçalhos', nota: 'Figma: Nav/Top bars (Top_App_Bar, Header_Types) e Modais (Header_ModalSheet)', Componente: VitrineCabecalhos },
    { id: 'abas-educaui', titulo: 'Abas em pílula', nota: 'Figma: Nav/Tabs → Tab_Nav (basico e destaque, md e sm, com aviso)', Componente: VitrineAbas },
    { id: 'listas-educaui', titulo: 'Listas', nota: 'Figma: Lists → List item 0 / -2 / -4 Density', Componente: VitrineListas },
    { id: 'etapas-educaui', titulo: 'Etapas', nota: 'Figma: Progress indicators → Step_Line, Step_item_Mark, Step_Item_Container, Line_Status_Step_Item', Componente: VitrineEtapas },
    { id: 'botoes-educaui', titulo: 'Botões do app', nota: 'Figma: Buttons → Button_Link_Profile, Thumbs_Button, Small FAB_Button_Close', Componente: VitrineBotoes },
    { id: 'chips-educaui', titulo: 'Chips e selos', nota: 'Figma: Chips/Tags → Assistive_Chip, Filter_Chip; Badges → Badge_Marker', Componente: VitrineChips },
    { id: 'campos-educaui', titulo: 'Texto longo e arquivos', nota: 'Figma: Inputs → Textarea; Upload file → Upload_File, Upload_Document', Componente: VitrineCampos },
    { id: 'selecao-educaui', titulo: 'Segmentado e deslizantes', nota: 'Figma: Buttons → Button_Segmented; Sliders → Continuous, Discrete, Range Selection', Componente: VitrineSelecao },
    { id: 'flutuantes-educaui', titulo: 'FAB e dica rica', nota: 'Figma: Buttons → FAB_Small, FAB_Small_Label; Tooltips → Tooltip, Rich Tooltip', Componente: VitrineFlutuantes },
    { id: 'busca-educaui', titulo: 'Busca aberta', nota: 'Figma: Search → Search_View full-screen, Search_View_Modal', Componente: VitrineBusca },
    { id: 'navegacao-app-educaui', titulo: 'Navegação do app', nota: 'Figma: Nav/Navigation → Nav_Bar_Base, Navigation Rail, Navigation Drawer', Componente: VitrineNavegacaoApp },
    { id: 'quadro-educaui', titulo: 'Quadro de horário e identificação', nota: 'Figma: ↳ Cards → Cards - Conjunto (Group_Home_Calendar_ID_Mobile, Card_Calendar_Widget_Date_Event, Card_ID_Widget)', Componente: VitrineQuadro },
    { id: 'desempenho-educaui', titulo: 'Desempenho', nota: 'Figma ↳ Estudante › Desempenho: Top_App_Bar Tipo=11, Card_Course_Type_Status, Header_Course_Performance, Primary tabs, Modal sheet - Período, Modal - Período', Componente: VitrineDesempenho },
    { id: 'financeiro-educaui', titulo: 'Financeiro', nota: 'Figma ↳ Estudante › Financeiro - NOVO: Card_Payment_Finance, Resumo, Alert_Action, Checkboxes, Tooltip', Componente: VitrineFinanceiro },
    { id: 'perfil-educaui', titulo: 'Perfil', nota: 'Figma ↳ Estudante › Perfil: cabeçalho, Container_Curso_Matricula, Button_Link_Profile, Switch, Modal sheet termos de uso', Componente: VitrinePerfil },
    { id: 'pendencias-educaui', titulo: 'Pendência de Documentação', nota: 'Figma ↳ Estudante › Pendência de Documentação - NOVO: Header_Destaque_Tela, Card_Course_Type_Status, List_UC_Item_Info', Componente: VitrinePendencias },
    { id: 'documentos-educaui', titulo: 'Documentos e Certificados', nota: 'Figma ↳ Estudante › Documentos e Certificados: Card_File_Folder, Card_Arquivo_Date_Size, seletor do curso, ModalView_Image_File_Types', Componente: VitrineDocumentos },
    { id: 'assinaturas-educaui', titulo: 'Assinatura de documentos', nota: 'Figma ↳ Estudante › Assinatura de documentos: Card_Doc_Image_Title_Local, Empty_File, [template] Modal_Signature', Componente: VitrineAssinaturas },
    { id: 'carteira-transporte-educaui', titulo: 'Carteira de transporte público', nota: 'Figma ↳ Estudante › Carteira de transporte púbico: Card_Transport_Sharing, diálogos de compartilhar/remover, Histórico de aceite', Componente: VitrineCarteiraTransporte },
    { id: 'pesquisas-educaui', titulo: 'Pesquisas e Feedback', nota: 'Figma ↳ Estudante › Pesquisas de satisfação: Card_Action_Date_Status, Dropdown matricula, grupo sem pesquisa', Componente: VitrinePesquisas },
    { id: 'identificacao-educaui', titulo: 'Identificação Estudantil', nota: 'Figma ↳ Estudante › Identificação estudantil: Card_ID_SESI / SENAI / UNISENAI e Grafismo Identificação, com a animação de abertura', Componente: VitrineIdentificacao },
    { id: 'central-ajuda-educaui', titulo: 'Central de ajuda', nota: 'Figma ↳ Estudante › Central de Ajuda - Novo: faq-nav, List_Action_Interactive, Modal sheet - descrição ajuda', Componente: VitrineCentralAjuda },
  { id: 'quadro-horarios-educaui', titulo: 'Quadro de horários', nota: 'Figma ↳ Estudante › Quadro de horários: cabeçalho com faixa de dias, Card_Events_Types, calendário do mês e Cursos em exibição', Componente: VitrineQuadroHorarios },
    { id: 'carrossel-educaui', titulo: 'Carrossel', nota: 'Figma: Carousel e Dots_Slide', Componente: VitrineCarrossel },
    { id: 'horario-educaui', titulo: 'Seletor de horário', nota: 'Figma: Time pickers → Keyboard picker', Componente: VitrineHorario },
    { id: 'ilustracoes-educaui', titulo: 'Ilustrações', nota: 'Figma: Ilustrações → estados vazios, confirmação, feedback e apoio', Componente: VitrineIlustracoes },
    { id: 'icones-educaui', titulo: 'Ícones próprios do EducaUI', nota: 'Figma EducaUI, página Ícones: arquivos, redes, emojis, Highlight Page, Menu, Agenda Digital e ícones com fundo', Componente: VitrineIconesEducaUI },
  ],
  // SENAI BR - Design System organizado em Fundamentos e Componentes
  'senai-br': [
    // ═══════════════ FUNDAMENTOS ═══════════════
    { id: 'tipografia-senai-br', titulo: 'Tipografia', nota: 'Open Sans · Escala tipográfica do Design System', Componente: VitrineTipografia, grupo: 'Fundamentos' },
    { id: 'cores-senai-br', titulo: 'Paleta de Cores', nota: 'Escalas cromáticas: Primary, Secondary, Neutral, Danger, Success', Componente: VitrineCores, grupo: 'Fundamentos' },
    { id: 'grids-senai-br', titulo: 'Grids de Layout', nota: 'Breakpoints e sistema de colunas responsivo', Componente: VitrineGridsSenaiBr, grupo: 'Fundamentos' },
    { id: 'espacamento-senai-br', titulo: 'Espaçamento', nota: 'Escala de spacing para padding e margin', Componente: VitrineEspacamento, grupo: 'Fundamentos' },
    { id: 'elevacao-senai-br', titulo: 'Elevação (Sombras)', nota: 'Níveis de elevação para camadas de interface', Componente: VitrineElevacao, grupo: 'Fundamentos' },
    { id: 'raios-senai-br', titulo: 'Raios de Borda', nota: 'Escala de border-radius', Componente: VitrineRaios, grupo: 'Fundamentos' },
    { id: 'logo-senai-br', titulo: 'Logo SENAI', nota: 'Versões da marca para fundos claros e escuros', Componente: VitrineLogoSenai, grupo: 'Fundamentos' },
    { id: 'icones-senai-br', titulo: 'Ícones', nota: 'Biblioteca de ícones do Design System', Componente: VitrineIconesSenaiBr, grupo: 'Fundamentos' },
    { id: 'gradientes-senai-br', titulo: 'Gradientes Holográficos', nota: 'Gradientes especiais para elementos de destaque', Componente: VitrineGradientesHolograficos, grupo: 'Fundamentos' },
    { id: 'glassmorphism-senai-br', titulo: 'Glassmorphism', nota: 'Efeitos de vidro fosco para overlays', Componente: VitrineGlassmorphism, grupo: 'Fundamentos' },
    // ═══════════════ COMPONENTES ═══════════════
    { id: 'alert-box-senai-br', titulo: 'Alert Box', nota: 'Caixas de alerta para feedback ao usuário', Componente: VitrineAlertBox, grupo: 'Componentes' },
    { id: 'avatar-senai-br', titulo: 'Avatar', nota: 'Componentes de avatar para perfis de usuário', Componente: VitrineAvatar, grupo: 'Componentes' },
    { id: 'badges-senai-br', titulo: 'Badges', nota: 'Etiquetas e indicadores de status', Componente: VitrineBadges, grupo: 'Componentes' },
    { id: 'botoes-senai-br', titulo: 'Buttons', nota: 'Botões e ações interativas', Componente: VitrineBotoesSenaiBr, grupo: 'Componentes' },
    { id: 'cards-senai-br', titulo: 'Cards', nota: 'Containers para agrupamento de conteúdo', Componente: VitrineCards, grupo: 'Componentes' },
    { id: 'modal-senai-br', titulo: 'Modal', nota: 'Janelas modais para ações e confirmações', Componente: VitrineModal, grupo: 'Componentes' },
    { id: 'table-senai-br', titulo: 'Table', nota: 'Tabelas para exibição de dados', Componente: VitrineTable, grupo: 'Componentes' },
    { id: 'inputs-senai-br', titulo: 'Inputs', nota: 'Campos de entrada de dados', Componente: VitrineInputs, grupo: 'Componentes' },
    { id: 'checkbox-radio-senai-br', titulo: 'Checkbox e Radio', nota: 'Controles de seleção', Componente: VitrineCheckboxRadio, grupo: 'Componentes' },
  ],
}
