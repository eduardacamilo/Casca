import type { AulaQuadro, CorAula } from '../../design-system/componentes/quadro-horarios'
// Dados do Quadro de horários (Figma ↳ Estudante › Quadro de horários, nó 96862:7667). Segunda, terça, quinta e sexta têm
// aulas; domingo, quarta e sábado são "Sem aula" (decisão do plano). A terça da versão principal e a segunda da Unisenai
// são as aulas dos quadros do Figma (96862:7668 e 97574:95002); as outras são plausíveis. "Hoje" é a data real.
export type VersaoQuadro = 'principal' | 'unisenai'
export type CursoQuadro = { id: 'tec' | 'emi' | 'uni'; titulo: string; apoio: string }
export const cursosQuadro: Record<VersaoQuadro, CursoQuadro[]> = {
  principal: [
    { id: 'tec', titulo: 'Técnico em Desenvolvimento de Sistemas', apoio: 'Ensino Médio Integrado - SENAI' },
    { id: 'emi', titulo: 'Ensino Médio Integrado', apoio: 'Técnico em Desenvolvimento de Sistemas - SESI' },
  ],
  unisenai: [{ id: 'uni', titulo: 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas', apoio: 'Graduação - UNI SENAI' }],
}
const obsPadrao = 'Vamos abordar temas como ética profissional, empreendedorismo, desenvolvimento de carreira.'
type Base = Pick<AulaQuadro, 'inicio' | 'fim' | 'cor' | 'titulo' | 'local' | 'docente' | 'curso'> & Partial<AulaQuadro>
let contador = 0
const aula = (b: Base): AulaQuadro => ({
  id: `aula-${contador++}`, horario: 'Local', encontro: 'Presencial', encontroNoCartao: false, tipo: 'presencial', modalidade: 'Ensino Médio Integrado', sala: b.local.replace('Local: ', ''), polo: 'Unidade Florianópolis', observacao: obsPadrao, ...b,
})
const cor = (c: CorAula) => c
const principal: Record<number, AulaQuadro[]> = {
  1: [
    aula({ inicio: '07:00', fim: '08:00', cor: cor('amarelo'), titulo: 'UC: Linguagens e suas Tecnologias', local: 'Local: TJ - LABINFO - 01 OK', docente: 'Carlos Roberto da Silva Filho', curso: 'emi' }),
    aula({ inicio: '08:00', fim: '09:10', cor: cor('vermelho'), titulo: 'UC: Fundamentos de Sistemas', local: 'Local: TA - FABINFO - 04 OK', docente: 'Roberta da Silva Moraes', curso: 'tec' }),
    aula({ inicio: '09:10', fim: '10:00', cor: cor('roxo'), titulo: 'UC: Mundo do Trabalho', local: 'Local: TA - FABINFO - 04 OK', docente: 'Roberta da Silva Moraes', curso: 'tec' }),
  ],
  2: [
    aula({ inicio: '07:00', fim: '08:00', cor: cor('amarelo'), titulo: 'UC: Ciências Humanas e Sociais Aplicadas', local: 'Local: TJ - LABINFO - 01 OK', docente: 'Carlos Roberto da Silva Filho', curso: 'emi', tipo: 'avaliacao' }),
    aula({ inicio: '08:00', fim: '09:10', cor: cor('vermelho'), titulo: 'UC: Matemática e suas Tecnologias I', local: 'Local: TJ - LABINFO - 01 OK', docente: 'Carlos Roberto da Silva Filho', curso: 'emi' }),
    aula({ inicio: '09:10', fim: '10:00', cor: cor('roxo'), titulo: 'UC: Mundo do Trabalho', local: 'Local: TA - FABINFO - 04 OK', docente: 'Roberta da Silva Moraes', curso: 'tec', sala: 'TJ - LABINFO - 01 OK' }),
    aula({ inicio: '10:00', fim: '11:45', cor: cor('azul'), horario: 'Brasília', titulo: 'UC: Ciências da Natureza e suas Tecnologias', local: 'Local: Acesse o AVA', docente: 'Roberta da Silva Moraes', curso: 'emi', tipo: 'ava', encontro: 'Síncrono mediado', encontroNoCartao: true, modalidade: 'Técnico em Desenvolvimento de Sistemas' }),
  ],
  4: [
    aula({ inicio: '07:00', fim: '08:00', cor: cor('amarelo'), titulo: 'UC: Matemática e suas Tecnologias II', local: 'Local: TJ - LABINFO - 01 OK', docente: 'Carlos Roberto da Silva Filho', curso: 'emi' }),
    aula({ inicio: '08:00', fim: '09:10', cor: cor('roxo'), titulo: 'UC: Programação de Computadores', local: 'Local: TA - FABINFO - 04 OK', docente: 'Roberta da Silva Moraes', curso: 'tec' }),
    aula({ inicio: '09:10', fim: '10:00', cor: cor('vermelho'), titulo: 'UC: Mundo do Trabalho', local: 'Local: TA - FABINFO - 04 OK', docente: 'Roberta da Silva Moraes', curso: 'tec' }),
  ],
  5: [
    aula({ inicio: '07:00', fim: '08:00', cor: cor('azul'), titulo: 'UC: Ciências da Natureza e suas Tecnologias', local: 'Local: TJ - LABINFO - 01 OK', docente: 'Carlos Roberto da Silva Filho', curso: 'emi' }),
    aula({ inicio: '08:00', fim: '09:10', cor: cor('amarelo'), titulo: 'UC: Sistemas Operacionais', local: 'Local: TA - FABINFO - 04 OK', docente: 'Roberta da Silva Moraes', curso: 'tec' }),
    aula({ inicio: '09:10', fim: '10:00', cor: cor('vermelho'), titulo: 'UC: Linguagens e suas Tecnologias', local: 'Local: TJ - LABINFO - 01 OK', docente: 'Carlos Roberto da Silva Filho', curso: 'emi' }),
  ],
}
const uni = (b: Base): AulaQuadro => aula({ encontroNoCartao: true, modalidade: 'Superior de Tecnologia', ...b })
const unisenai: Record<number, AulaQuadro[]> = {
  1: [
    uni({ inicio: '07:00', fim: '08:00', cor: cor('amarelo'), titulo: 'UC: [Tutoria] Engenharia de Requisitos', local: 'Local: N/A', docente: 'Gustavo Stangherlin', curso: 'uni', tipo: 'avaliacao', sala: 'N/A' }),
    uni({ inicio: '08:00', fim: '09:10', cor: cor('vermelho'), titulo: 'UC: Programação Orientada à Objetos', local: 'Local: TJ - LABINFO - 01 OK', docente: 'Carlos Roberto da Silva Filho', curso: 'uni' }),
    uni({ inicio: '09:10', fim: '10:00', cor: cor('roxo'), titulo: 'UC: Projeto Aplicado I', local: 'Local: TA - FABINFO - 04 OK', docente: 'Roberta da Silva Moraes', curso: 'uni' }),
    uni({ inicio: '10:00', fim: '11:45', cor: cor('azul'), horario: 'Brasília', titulo: 'UC: Projeto, Desenvolvimento e Gerenciamento de Banco de Dados', local: 'Local: Acesse o AVA', docente: 'Sandra Mara Brenzinski', curso: 'uni', tipo: 'ava', encontro: 'Síncrono mediado' }),
  ],
  2: [
    uni({ inicio: '07:00', fim: '08:00', cor: cor('azul'), titulo: 'UC: Arquitetura de Software', local: 'Local: TJ - LABINFO - 01 OK', docente: 'Carlos Roberto da Silva Filho', curso: 'uni' }),
    uni({ inicio: '08:00', fim: '09:10', cor: cor('amarelo'), titulo: 'UC: Projeto Aplicado I', local: 'Local: TA - FABINFO - 04 OK', docente: 'Roberta da Silva Moraes', curso: 'uni' }),
    uni({ inicio: '09:10', fim: '10:00', cor: cor('roxo'), titulo: 'UC: Programação Orientada à Objetos', local: 'Local: TJ - LABINFO - 01 OK', docente: 'Carlos Roberto da Silva Filho', curso: 'uni' }),
  ],
  4: [
    uni({ inicio: '07:00', fim: '08:00', cor: cor('vermelho'), titulo: 'UC: Engenharia de Requisitos', local: 'Local: N/A', docente: 'Gustavo Stangherlin', curso: 'uni', sala: 'N/A' }),
    uni({ inicio: '08:00', fim: '09:10', cor: cor('roxo'), titulo: 'UC: Banco de Dados', local: 'Local: TA - FABINFO - 04 OK', docente: 'Sandra Mara Brenzinski', curso: 'uni' }),
    uni({ inicio: '09:10', fim: '10:00', cor: cor('amarelo'), titulo: 'UC: Projeto Aplicado I', local: 'Local: TA - FABINFO - 04 OK', docente: 'Roberta da Silva Moraes', curso: 'uni' }),
  ],
  5: [
    uni({ inicio: '07:00', fim: '08:00', cor: cor('amarelo'), titulo: 'UC: Arquitetura de Software', local: 'Local: TJ - LABINFO - 01 OK', docente: 'Carlos Roberto da Silva Filho', curso: 'uni' }),
    uni({ inicio: '08:00', fim: '09:10', cor: cor('azul'), titulo: 'UC: Banco de Dados', local: 'Local: TA - FABINFO - 04 OK', docente: 'Sandra Mara Brenzinski', curso: 'uni' }),
  ],
}
/** Aulas de um dia da semana (0 = domingo … 6 = sábado); vazio = "Sem aula". */
export const aulasDoDia = (versao: VersaoQuadro, diaSemana: number): AulaQuadro[] => (versao === 'unisenai' ? unisenai : principal)[diaSemana] ?? []
export const nomesDia = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']
export const abreviacoesDia = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
export const nomesMes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
