# Plano para completar o Design System EducaUI

Fonte: Figma "EducaUI - Design System" (`qmgrSQPA0ZvIhykZNkmYm8`), varrido página por página. Os números entre colchetes são a quantidade de variantes do conjunto no Figma. Situação: **feito** (já no código), **parcial** (estilo aplicado, faltam variantes) ou **falta**.

## Regra de destino
- **Componente genérico do M3/EducaUI** (botão, chip, lista, slider…): estilo em `design-system/educaui.css` sobre os componentes da casca (`src/components/ui`); variantes novas como `variant`/`size` do componente da casca.
- **Componente do produto** (cards de publicação, headers do app, cards de pagamento…): `src/projetos/espaco-do-estudante/design-system/componentes/`, com seção própria na vitrine (`src/projetos/vitrines.ts`). Não entra na casca.
- **Template** (formulário, modal pronto, e-mail): padrão em `docs/` do projeto e, quando útil, tela de exemplo do projeto.
- Cada item entra junto com: exemplo na vitrine, linha em `design-system.md` e checagem `npx tsc -b`.

## Fora do escopo
THUMBNAIL, DOCUMENTATION, PLAYGROUND (↳ Ignorar, ↳ Melhorias) e as páginas-capa (FORMULÁRIOS, TEMPLATES, ACESSIBILIDADE, FOUNDATIONS, COMPONENTS).

## Fase 1 — Fundamentos que faltam
| Página | Conteúdo no Figma | Situação |
|---|---|---|
| Colors | tokens Light/Dark, `.Shape`, Cores - Perfis | feito (temas por curso aplicados pelo perfil na casca) |
| Typography | escala M3 | feito |
| Icones | Material + ícones próprios + Agenda Digital | feito |
| Brand | Logo-senai [3], logo-sesi-senai [3], logo-sesi [3], Logos [2], Logo EE vertical/horizontal | falta |
| Grids | Examples/Layout grid [11] | falta (colunas, margens e gutters por breakpoint) |
| Ilustrações | 14 Empty_* (estados vazios), Ilustra_Ok/Mail, Feedback positivo/negativo, Avatar_Emoji [57], Grafismo_Escola [5] | feito: `Ilustracao` + `EmptyState ilustracao` (faltam Avatar_Emoji e Grafismo_Escola) |
| Imagery | Image_Size [5], proporções de imagem | falta |
| Utilities | Scrim, Keyboard [12], Device frame, Home indicator, Chrome Browser & URL [2], Project status [6], Identification [2] | parcial (teclado, moldura e scrim já existem na casca) |
| Diretrizes de Acessibilidade | página de diretrizes | falta (vira seção do `design-system.md`) |

## Fase 2 — Componentes M3 genéricos
| Página | Conjuntos | Situação |
|---|---|---|
| Buttons | Buttons [540] | feito |
| | Button_Icon [125], Thumbs_Button [8] | parcial (`BotaoPolegar` feito) |
| | Segmented button: Button_Segmented_IconGroup [5], Button_Item_Segmented_Icon [54], emoji [4/54] | feito: `BotaoSegmentado` (falta o de emoji) |
| | FAB_Small [36], FAB_Small_Label [16], Small FAB_Button_Close | feito: `Fab`, `FabFechar` |
| | Button_Link_Profile [5], Buttom_Link_Social_Icon [2], Button_Emoji_Time [4], Button_Publi_Post | parcial (`BotaoLinkPerfil` feito) |
| Chips/Tags | Tag_Basic [84], Tag_Types [48] | feito |
| | Input_Chip [16], Assistive_Chip [36], Filter_Chip [24], Suggestion_Chip [48] | parcial (`ChipAssistivo`, `ChipFiltro` feitos) |
| Badges | Badges [6], Badge_Marker [30] | feito (`MarcadorBadge`) |
| Alerts | Alert_Action [24] | feito |
| Avatars | Generic_Avatar [102], Avatar_Kids [3], Group_Avatar_Profile | parcial (falta grupo e kids) |
| Checkboxes | Checkboxes [30] | feito |
| Radio button | Radio_Buttons [10] | feito |
| Switch | Switch [20], Mode [2] | feito (falta Mode claro/escuro) |
| Inputs | Text_Field_Basic [120], Combo_Box [12], Text_Field_Search [15] | feito |
| | Textarea [14] | feito (`CampoTextoLongo`) |
| | Input_Login [2] | falta |
| Search | Search_Bar [15] | feito |
| | Search_View_Modal [4], Search_View full-screen [4], Search_Simple_AI [3] | feito: `BuscaAberta` (falta a busca com IA) |
| Select | Select [12] | feito |
| Lists | List item -4 / -2 / 0 Density [197/217/300] | feito: `ItemLista` |
| Dividers | Horizontal/Vertical (7), Divider_Data [2] | feito (falta Divider_Data) |
| Progress indicators | circular/linear determinate e indeterminate | feito |
| | Step_Line [8], Step_Item_Container [6], Step_item_Mark [3], Line_Status_Step_Item [4], loaders animados | feito: `BarraEtapas`, `MarcadoresEtapas`, `LinhaDoTempo` (faltam os loaders animados) |
| Sliders | Range Selection [12], Centered [12], Discrete [14], Continuous [12], Slider_Page_Indicator [3] | feito: `Deslizante`, `DeslizanteIntervalo` (faltam Centered e Page Indicator) |
| Carousel | Carousel [8], Full screen [1], Carousel_Image [2], Group_Image [5], Dots_Slide [2] | falta |
| Date pickers | Docked [3], Input [3], Modal [4] | feito |
| Time pickers | Dial picker [4], Keyboard picker [2] | falta |
| Calendar | Date_Complet_Calendar [13], Work_Day [4], Line_Event/Time [2/3], Card_Events_Types [8], Desktop_Calendar_Base | parcial |
| Dialogs | Basic [2], List [2], Scrollable list [2] | feito (estilo M3: `#EAEFF3`, raio 28px) |
| Modais | Header_ModalSheet [3], ModalView_Image_* [4/4], Modal_ChatAI_Text [8] + templates | parcial (Header_ModalSheet feito: `CabecalhoFolha`) |
| Sheets | Side Sheet [4], Bottom sheet [2] | feito |
| | ModalSheet_Comment_Variable [6], Comment_Types [7], Upload/Privacy/Credit card (templates) | falta (produto) |
| Snackbar | Snackbar [10] | feito (azul escuro `#00117D`) |
| Tooltips | Plain [2], Tooltip [9], Rich Tooltip | feito (`DicaRica`) |
| Table & Pagination | Table unit [6], Pagination [21] | feito (linha de 56 px) |
| Skeleton | 4 conjuntos de skeleton por tipo de card | parcial |
| Upload file | Upload_File [3], Upload_Document [27], Loader [4], PDF_Loader [6] | feito (`EnvioArquivo`, `DocumentoAnexado`) |
| Nav/Tabs | Primary/Secondary tabs, Tabs [10], Tab_Nav [6], Tab_Neutral_Base [2] | feito (Tab_Nav: `AbasPilula`) |
| Nav/Menu | Menu [3] e list items por densidade | feito |
| Nav/Navigation | Navigation bar [6], Navigation Rail [3], Navigation Drawer, Nav items | parcial (barra inferior do mobile existe; faltam Rail e Drawer) |
| Nav/Top bars | Top_App_Bar [12], Header_Types [27], Top_Chat Mobile/Desktop [6/7] | feito: `CabecalhoApp`, `CabecalhoDesktop` (falta busca e chat) |

## Fase 3 — Componentes do produto (Espaço do Estudante)
Composições próprias do app; ficam no projeto, agrupadas por domínio.
| Grupo | Conjuntos (página) |
|---|---|
| Navegação do app | Nav-Mobile/Desktop_Menu_Line, Nav_HomeEE/ED_Top_Desktop, Footer [2] (Nav/Navigation) |
| Headers | Header_Home_Mobile [5], Header_Course_Performance [7], Header_Perfil [5], Header_Requirement, Header_Dependentes, Headers_Home_Desktop [3], Header_Session_AgendaDigital [8], Perfil_Seleção [4], Change_Dependents [3] e versões desktop (Nav/Headers, 24 conjuntos) |
| Home e widgets | Card_Widget_Grades_Chart [4], Card_ID_Widget [6], Group_Home_* (Blog, Calendar, Links, AgendaDigital, Acompanhamento), Card_Links_Interactive [5] (Cards) |
| Publicações e blog | Card_Publi_* (User_CompletView [21], User_Creator [36], EditPost [15], Search [6], Group_Resume [8]…), Publi_Header_Types [18], List_Publi_NewAction [27], botões de reação/like (Cards) |
| Notificações e avisos | Card_Notification_Content [21], Icons_Notification [8], Group_Slider_Alert, Card_Body_Alert_Icon [3], Card_Automatic_Message [4] (Cards) |
| Acadêmico | Card_Course_Type_Status [4], Card_Collapsible_UC_*, Card_Class_ADM_Diaries, Card_Status_Course_Class_Number, Card_UC_Details_Price_Selectable [5], Card_History [5], List_UC_Item_Info [4] (Cards, Lists) |
| Financeiro | Card_Payment_Finance [2], Card_Payment_Status_Date [5] (+ desktop), List_Payment_Type_Card [3], Container_Price [2] (Cards, Lists, Headers) |
| Documentos e identificação | Card_ID_SESI/SENAI/UNISENAI [3 cada], Grafismo Identificação [4×3], Card_File_Folder [3], Card_Arquivo_Date_Size [2], Card_Doc_Image_Title_Local [4] (Cards) |
| Responsáveis e dependentes | Card_Perfil_Responsible_Status, Card_Dependent_Kids_Action [2], Card_Responsáve_Sliders [7], Card_Details_EarlyDepartureResponsible [3] (Cards) |
| Agenda Digital | Card_List_Time_Categories_Sleep [4], Card_List_Time_Work [4], List_RateItem_Food [3], Emoji_Rate_Food [6], Button_TimeIcon (Cards, Lists) |
| Cotista | Card_Interative_Types_Cotista [6/2], Card_StatusNumber_Interative_Types_Cotista [2], Body_Title_Tag_Cotista [2] (Cards) |
| Mensagens e chat | Message_Type_Balloon [38], Input_Message_Types [16], List_Message_Line_Item_Perfil [10], Badge_React_Emoji [4], HeaderMobile/Desktop_message (Inputs, Lists, Headers) |
| Listas do produto | List_Info_Details [3], List_Action_Interactive [3], List_Item_Select [2], List_ItemType_User_Student [9], List_Card_SENAI_SESI [2], List_Block_Tittle [2] (Lists) |

## Fase 4 — Templates e padrões
| Página | Conteúdo | Destino |
|---|---|---|
| Formulários | Dados pessoais, Endereço, Telefone, E-mail, Fale conosco, Novo responsável, Cartão de crédito, Feedback/Cotista | padrões de formulário em `docs/` + exemplos |
| Templates | Publicações, Assinatura de documento, Central de Ajuda, Mensagens desktop, Senha, Emoji, Alimentação e alergias, Modal responsável/docente, Classes, Detalhes do estudante | padrões de tela do projeto |
| Templates de E-mail | Bem-vindo, Informativo - Estudante | painel Templates de e-mail da casca |
| Mensagens do Sistema | textos de sistema (desktop) | guia de mensagens em `docs/` |

## Ordem (revista pelo uso real nas telas, ver [`telas-figma.md`](./telas-figma.md))
1. ~~Temas por perfil de curso~~ (feito).
2. **Fase 2 pelos mais usados**: ~~Top_App_Bar e Header_Types; Header_ModalSheet~~ (feitos); ~~Tab_Nav; listas M3; etapas~~ (feitos); ~~Button_Link_Profile; chips assistivo e de filtro; Badge_Marker; FAB pequeno de fechar; Thumbs_Button; Textarea e Upload~~ (feitos).
3. ~~Ilustrações~~ (feito).
4. Restante da Fase 2 (Segmented, FAB completo, Navigation Rail/Drawer, Search View, tooltip rico, sliders, carrossel, time picker) e da Fase 1 (Brand, Grids, Imagery, Acessibilidade).
5. Fase 3 sob demanda, começando por List_UC_Item_Info, Card_Summary_Details, Card_Events_Types, chat e Card_Register Info_Selectable.
6. Fase 4.

## Decisões tomadas
- Dialogs: estilo M3 (`#EAEFF3`, raio 28px, padding 24px). Os Modais do produto continuam como templates próprios.
- Snackbar: azul escuro (Blue 900 `#00117D`; no tema escuro `#001EB8`).
- Tabela: linha de 56 px, equilíbrio entre 40 px (densa) e 72 px (Figma).
- Fase 3 (componentes do produto): sob demanda, junto com cada tela prototipada.
