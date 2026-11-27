// Tokens de cor do Design System EducaUI (modo claro e escuro), com o nome do Figma. Usados pela inspeção da casca
// para mostrar o token ao lado do hex de uma cor (lateral Inspecionar → Propriedades). Valores de docs/design-system.md;
// ao mudar um token em src/index.css, atualize aqui.
export type DesignToken = { name: string; value: string }

export const designTokens: DesignToken[] = [
  { name: 'Primary', value: '#1932D4' },
  { name: 'Surface Primary Tint', value: '#3449E6' },
  { name: 'Primary Container', value: '#0D2ACF' },
  { name: 'On Primary Fixed Variant', value: '#001EB8' },
  { name: 'Primary Fixed', value: '#E1E7F8' },
  { name: 'Primary Fixed Dim', value: '#98A4FF' },
  { name: 'Inverse Primary', value: '#C0C6FE' },
  { name: 'On Primary', value: '#FFFFFF' },
  { name: 'Secondary', value: '#F86EAB' },
  { name: 'Tertiary', value: '#FF7352' },
  { name: 'Background / Surface Container Low', value: '#F2F4F6' },
  { name: 'Surface', value: '#F8FAFC' },
  { name: 'Surface Container', value: '#EDEFF1' },
  { name: 'Surface Container High', value: '#EAEFF3' },
  { name: 'Surface Container Highest', value: '#E1E3E5' },
  { name: 'On Surface', value: '#15161F' },
  { name: 'On Surface Variant', value: '#444655' },
  { name: 'Outline', value: '#757687' },
  { name: 'On Surface Variant Middle', value: '#8B8B97' },
  { name: 'On Surface Variant Soft', value: '#ABAAB4' },
  { name: 'Inverse Surface', value: '#313030' },
  { name: 'Feedback/Error', value: '#D41F1F' },
  { name: 'Feedback/Error Container', value: '#FFEBEB' },
  { name: 'Feedback/On Error Container', value: '#900303' },
  { name: 'Feedback/Success', value: '#27862C' },
  { name: 'Feedback/Success Container', value: '#D0FFD2' },
  { name: 'Feedback/Warning', value: '#BB6401' },
  { name: 'Feedback/Warning Container', value: '#FFE8CD' },
  { name: 'Feedback/Info', value: '#107CD1' },
  { name: 'Feedback/Info Container', value: '#D6EDFF' },
  // modo escuro
  { name: 'Surface (escuro)', value: '#121010' },
  { name: 'Surface Container Low (escuro)', value: '#242429' },
  { name: 'Surface Container (escuro)', value: '#313030' },
  { name: 'Outline Variant (escuro)', value: '#444655' },
  { name: 'On Surface (escuro)', value: '#F8FAFC' },
]
