// Telas de cada projeto, por id (o mesmo de src/projetos/registro.ts). Separado do registro porque importa páginas.
import type { Screen } from './tipos'
import { telasEspacoDoEstudante } from './espaco-do-estudante/telas'

export const telasPorProjeto: Record<string, Screen[]> = {
  'espaco-do-estudante': telasEspacoDoEstudante,
}
