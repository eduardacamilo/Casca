// Telas de cada projeto, por id (o mesmo de src/projetos/registro.ts). Separado do registro porque importa páginas.
import type { Screen } from './tipos'
import { telasEspacoDoEstudante } from './espaco-do-estudante/telas'
import { telasSenaiBr } from './senai-br/telas'
import { telasPlataformaHabilita } from './plataforma-habilita/telas'

export const telasPorProjeto: Record<string, Screen[]> = {
  'espaco-do-estudante': telasEspacoDoEstudante,
  'senai-br': telasSenaiBr,
  'plataforma-habilita': telasPlataformaHabilita,
}
