// Perfis de acesso (nome + cor de destaque). Mantidos no código-fonte, não pela interface.
// Jornadas referenciam o perfil pelo nome (ex.: 'Perfil Exemplo B: Caixa 1').
// user: pessoa fictícia mostrada no avatar do menu do protótipo quando este perfil está ativo.
// dr: instituição do usuário, mostrada no topo do menu do protótipo (opcional; genérico).
// caixa: rótulo curto do subperfil; avaliacao: subperfil ainda em avaliação.
// cargo: função do usuário dentro do subperfil.
// Pequeno conjunto de perfis de exemplo, só para ilustrar grupos e caixas (troca de perfil na casca).
// Substitua pelos perfis reais do novo protótipo ao iniciar um projeto a partir do ProtoShell.
export type Grupo = 'Geral' | 'Perfil Exemplo A' | 'Perfil Exemplo B' | 'Administrador' | 'Estudante'
// escolas: exemplo de lista de escopo (perfis que só veem um subconjunto de dados vinculado a eles).
export type ProfileDef = { name: string; color: string; grupo?: Grupo; caixa?: string; avaliacao?: boolean; user?: { nome: string; email: string; cargo?: string }; dr?: { sigla: string; nome: string }; escolas?: string[] }

const corExemploB = '#059669'
export const profiles: ProfileDef[] = [
  { name: 'Geral', grupo: 'Geral', color: '#64748b', user: { nome: 'Visitante', email: 'visitante@example.com' } },
  { name: 'Perfil Exemplo A', grupo: 'Perfil Exemplo A', color: '#0284c7', user: { nome: 'Pessoa Exemplo A', email: 'exemplo.a@example.com' } },
  // Perfil Exemplo B tem duas caixas (subperfis), para ilustrar a troca de subperfil na casca.
  { name: 'Perfil Exemplo B: Caixa 1', grupo: 'Perfil Exemplo B', caixa: 'Caixa 1', color: corExemploB, user: { nome: 'Pessoa Exemplo B1', email: 'exemplo.b1@example.com', cargo: 'Caixa 1' } },
  { name: 'Perfil Exemplo B: Caixa 2', grupo: 'Perfil Exemplo B', caixa: 'Caixa 2', color: corExemploB, user: { nome: 'Pessoa Exemplo B2', email: 'exemplo.b2@example.com', cargo: 'Caixa 2' } },
  { name: 'Administrador', grupo: 'Administrador', color: '#dc2626', user: { nome: 'Pessoa Administradora', email: 'admin@example.com' } },
  // Estudante: usa o app do estudante no celular (jornada abre no modo Mobile).
  { name: 'Estudante', grupo: 'Estudante', color: '#1932D4', user: { nome: 'Talya Fernandes', email: 'talya.fernandes@example.com', cargo: 'Matrícula 123321' } },
]

export const grupos: Grupo[] = ['Perfil Exemplo A', 'Perfil Exemplo B', 'Administrador', 'Estudante']
export const profileOf = (name: string): ProfileDef => profiles.find((p) => p.name === name) ?? { name, color: '#737373' }
export const grupoDe = (name: string): Grupo | undefined => profileOf(name).grupo

// Variante regional de um perfil (ex.: "Perfil Exemplo A (SP)") tem as mesmas telas do perfil-base;
// o sufixo "(UF)" é só um exemplo de convenção — adapte-a se o seu protótipo tiver variantes assim.
export const perfilBase = (perfil: string) => perfil.replace(/ \([A-Z]{2}\)$/, '')
export const perfilPode = (lista: readonly string[] | undefined, perfil: string) => !lista || lista.includes(perfil) || lista.includes(perfilBase(perfil))
