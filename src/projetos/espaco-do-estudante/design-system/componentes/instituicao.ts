// Instituição do estudante (SESI, SENAI ou Uni SENAI), usada no cartão de identificação.
export type Instituicao = 'sesi' | 'senai' | 'unisenai'

/** Instituição a partir do tema do curso do perfil: Padrão = SESI; Uni Senai = Uni SENAI; demais cursos = SENAI. */
export const instituicaoDoTema = (tema?: string): Instituicao => (!tema || tema === 'responsavel' ? 'sesi' : tema === 'unisenai' ? 'unisenai' : 'senai') // Responsável = Padrão, só muda a cor
