// Dados fictícios da Pendência de Documentação (Figma ↳ Estudante › Pendência de Documentação - NOVO). As contagens
// das abas e dos cartões saem dos documentos: Pendente (7) = 4 + 2 + 1; Em análise (3) = 1 + 2. A graduação, com tudo
// aprovado, aparece na aba "Aprovada".
export type SituacaoDocumento = 'Pendente' | 'Em análise' | 'Aprovado'
export type Documento = { id: string; titulo: string; situacao: SituacaoDocumento; reprovacoes?: number }
export type CursoPendencia = { id: string; curso: string; matricula: string; matriculaCabecalho: string; tipo: string; documentos: Documento[] }
export const cursosPendencia: CursoPendencia[] = [
  { id: 'tecnico', curso: 'Técnico em Desenvolvimento de Sistemas', matricula: '123123', matriculaCabecalho: 'Matrícula 1809590', tipo: 'Ensino Técnico Integrado', documentos: [
    { id: 'identidade-aluno', titulo: 'Comprovante de identidade do aluno', situacao: 'Pendente', reprovacoes: 1 },
    { id: 'identidade-responsavel', titulo: 'Comprovante de identidade do responsável legal', situacao: 'Em análise' },
    { id: 'vacinacao', titulo: 'Comprovante de Vacinação', situacao: 'Aprovado' },
    { id: 'residencia', titulo: 'Comprovante de residência', situacao: 'Pendente' },
    { id: 'historico', titulo: 'Histórico escolar', situacao: 'Pendente' },
    { id: 'foto', titulo: 'Foto 3x4', situacao: 'Pendente' },
  ] },
  { id: 'ensino-medio', curso: 'Ensino médio', matricula: '123123', matriculaCabecalho: 'Matrícula 1744484', tipo: 'Ensino Médio Integrado', documentos: [
    { id: 'identidade-aluno', titulo: 'Comprovante de identidade do aluno', situacao: 'Pendente' },
    { id: 'residencia', titulo: 'Comprovante de residência', situacao: 'Pendente' },
    { id: 'identidade-responsavel', titulo: 'Comprovante de identidade do responsável legal', situacao: 'Em análise' },
    { id: 'historico', titulo: 'Histórico escolar', situacao: 'Em análise' },
  ] },
  { id: 'jovem-aprendiz', curso: 'Assistente em Processos de Gestão e Controle de Materiais', matricula: '123123', matriculaCabecalho: 'Matrícula 2016092', tipo: 'Aprendizagem Industrial', documentos: [
    { id: 'carteira-trabalho', titulo: 'Carteira de trabalho', situacao: 'Pendente' },
    { id: 'identidade-aluno', titulo: 'Comprovante de identidade do aluno', situacao: 'Aprovado' },
  ] },
  { id: 'graduacao', curso: 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas', matricula: '1141766', matriculaCabecalho: 'Matrícula 1141766', tipo: 'Graduação', documentos: [
    { id: 'identidade-aluno', titulo: 'Comprovante de identidade do aluno', situacao: 'Aprovado' },
    { id: 'diploma', titulo: 'Certificado de conclusão do ensino médio', situacao: 'Aprovado' },
  ] },
]
export const contar = (c: CursoPendencia, s: SituacaoDocumento) => c.documentos.filter((d) => d.situacao === s).length
export const todosAprovados = (c: CursoPendencia) => c.documentos.every((d) => d.situacao === 'Aprovado')
