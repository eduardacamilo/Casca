// Processo de exemplo em notação BPMN simplificada (pools/raias, tarefas, decisões, eventos).
// Dados fictícios — usados pelo painel "Mapa de processos" da casca (src/pages/processo.tsx → MapaProcesso).
// Ao iniciar um protótipo real a partir do ProtoShell, substitua pools/raias/fases/nos/arestas pelo
// processo do seu produto, mantendo a mesma estrutura de tipos. Veja também docs/mapa-de-processos.md.
import type { ModeloEmailId } from '@/trace/email-templates-panel'

export type Pool = { id: string; nome: string; cor: string }
export type Raia = { id: string; nome: string; pool: string; perfil?: string } // perfil = perfil do protótipo que faz a tarefa
export type TipoNo = 'inicio' | 'fim' | 'tarefa' | 'email' | 'notificacao' | 'decisao' | 'paralelo' | 'tempo'
export type Notificacao = { canal: 'sino' | 'aviso na tela'; destinatario: string; quando: string; detalhe: string }
export type No = {
  id: string
  tipo: TipoNo
  raia: string
  col: number // coluna (ordem no tempo)
  rotulo: string
  fase: string
  descricao?: string
  regras?: string[]
  perfilTela?: string // perfil usado na prévia quando a raia representa o sistema
  tela?: string // rota no protótipo
  fora?: boolean // acontece fora do sistema (e-mail, assinatura…)
  templateEmail?: ModeloEmailId
  notificacao?: Notificacao
}
export type Aresta = { de: string; para: string; rotulo?: string }
export type Fase = { id: string; nome: string; resumo: string }

export const pools: Pool[] = [
  { id: 'solicitante', nome: 'Solicitante', cor: '#0284c7' },
  { id: 'interno', nome: 'Equipe interna', cor: '#ea580c' },
  { id: 'sistema', nome: 'Sistema', cor: '#64748b' },
]

// Raias pelos mesmos perfis cadastrados em src/journey/profiles.ts.
export const raias: Raia[] = [
  { id: 'exemplo-a', nome: 'Perfil Exemplo A', pool: 'solicitante', perfil: 'Perfil Exemplo A' },
  { id: 'exemplo-b1', nome: 'Perfil Exemplo B: Caixa 1', pool: 'interno', perfil: 'Perfil Exemplo B: Caixa 1' },
  { id: 'exemplo-b2', nome: 'Perfil Exemplo B: Caixa 2', pool: 'interno', perfil: 'Perfil Exemplo B: Caixa 2' },
  { id: 'administrador', nome: 'Administrador', pool: 'interno', perfil: 'Administrador' },
  { id: 'sistema', nome: 'Sistema', pool: 'sistema' },
]

// As 4 fases do mesmo processo de exemplo descrito em docs/mapa-de-processos.md.
export const fases: Fase[] = [
  { id: 'solicitacao', nome: 'Solicitação', resumo: 'O Perfil Exemplo A cria o item de exemplo com os dados básicos (nome, categoria, responsável). Situação inicial: Rascunho.' },
  { id: 'revisao', nome: 'Revisão', resumo: 'O Perfil Exemplo B: Caixa 1 abre o item e decide se ele segue para execução ou volta para ajuste, com um motivo.' },
  { id: 'execucao', nome: 'Execução', resumo: 'O Perfil Exemplo B: Caixa 2 realiza o trabalho descrito pelo item aprovado e marca o item como Em revisão.' },
  { id: 'conclusao', nome: 'Conclusão', resumo: 'O Administrador confere o item executado e marca como Publicado, encerrando o processo.' },
]

export const nos: No[] = [
  { id: 'inicio', tipo: 'inicio', raia: 'exemplo-a', col: 0, rotulo: 'Início', fase: 'solicitacao' },
  { id: 'criar-item', tipo: 'tarefa', raia: 'exemplo-a', col: 1, rotulo: 'Criar item de exemplo', fase: 'solicitacao', tela: '/produtos', descricao: 'Na tela de exemplo, o Perfil Exemplo A cria um item com nome, categoria e responsável. Ao salvar, o item entra na lista como Rascunho.', regras: ['O item nasce sempre com a situação Rascunho.'] },
  { id: 'aviso-revisao', tipo: 'email', raia: 'sistema', perfilTela: 'Perfil Exemplo B: Caixa 1', col: 2, rotulo: 'Avisar quem revisa', fase: 'revisao', fora: true, templateEmail: 'aprovacao-pendente', descricao: 'Este nó existe só para mostrar como uma etapa se liga a um template de e-mail de exemplo: abra os detalhes da etapa e clique em "Ver modelo de e-mail".' },
  { id: 'revisar-item', tipo: 'decisao', raia: 'exemplo-b1', col: 3, rotulo: 'Revisão aprova o item?', fase: 'revisao', tela: '/produtos', descricao: 'O Perfil Exemplo B: Caixa 1 abre o item recebido e decide se ele segue para execução ou volta para ajuste, registrando um motivo quando devolve.' },
  { id: 'executar-item', tipo: 'tarefa', raia: 'exemplo-b2', col: 4, rotulo: 'Executar item de exemplo', fase: 'execucao', tela: '/produtos', descricao: 'Com o item aprovado, o Perfil Exemplo B: Caixa 2 realiza o trabalho descrito e marca o item como Em revisão.' },
  { id: 'publicar-item', tipo: 'tarefa', raia: 'administrador', col: 5, rotulo: 'Publicar item de exemplo', fase: 'conclusao', tela: '/produtos', descricao: 'O Administrador confere o item executado e marca como Publicado, encerrando o processo.' },
  { id: 'fim', tipo: 'fim', raia: 'administrador', col: 6, rotulo: 'Fim', fase: 'conclusao' },
]

export const arestas: Aresta[] = [
  { de: 'inicio', para: 'criar-item' },
  { de: 'criar-item', para: 'aviso-revisao', rotulo: 'salvo como Rascunho' },
  { de: 'aviso-revisao', para: 'revisar-item', rotulo: 'aviso recebido' },
  { de: 'revisar-item', para: 'criar-item', rotulo: 'devolvido' },
  { de: 'revisar-item', para: 'executar-item', rotulo: 'aprovado' },
  { de: 'executar-item', para: 'publicar-item' },
  { de: 'publicar-item', para: 'fim' },
]
