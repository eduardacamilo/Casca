import { useSyncExternalStore } from 'react'
import { adicionarConversaNova } from './conversas'
import type { IconeTopico } from '../../design-system/componentes/central-ajuda'

// FAQ da Central de ajuda (Figma ↳ Estudante › Central de Ajuda - Novo, nó 96898:49298). Os 9 tópicos e as 7 perguntas
// de Conta vêm do Figma, com a resposta de "Como editar meus dados pessoais?" copiada dele; as outras perguntas e
// respostas são plausíveis (decisão do plano). Textos corrigidos: "Rematrícula" e "IRPF".
export type PerguntaAjuda = { id: string; pergunta: string; resposta: string }
export type TopicoAjuda = { id: string; titulo: string; detalhe: string; icone: IconeTopico; perguntas: PerguntaAjuda[] }

const p = (id: string, pergunta: string, resposta: string): PerguntaAjuda => ({ id, pergunta, resposta })

export const topicosAjuda: TopicoAjuda[] = [
  { id: 'conta', titulo: 'Conta', detalhe: 'Dados, acesso e e-mails', icone: 'conta', perguntas: [
    p('dados', 'Como editar meus dados pessoais?', 'Na seção de Dados Pessoais, você tem a opção de alterar sua senha e visualizar suas informações. Para quaisquer modificações em outros dados, solicitamos que entre em contato com a secretaria da sua unidade, que estará à disposição para ajudar.'),
    p('notas', 'Como acessar minhas notas?', 'Abra Desempenho na barra de navegação, escolha o curso e toque na aba Notas ou Boletim. As notas aparecem assim que o professor as publica.'),
    p('senha', 'Como posso redefinir minha senha?', 'Em Perfil, toque em Alterar senha, informe a nova senha duas vezes e confirme. A senha precisa seguir as regras mostradas na tela; elas ficam verdes conforme você as cumpre.'),
    p('rematricula', 'Como fazer a minha rematrícula?', 'Quando o período de rematrícula estiver aberto, o item Rematrícula aparece em Mais opções. Siga as etapas e acompanhe a solicitação pelo mesmo menu.'),
    p('assinar', 'Como assinar documentos no aplicativo?', 'Em Mais opções, abra Assinatura de documentos, toque no documento que está em Aguardando, leia e toque em Assinar. Confirme a assinatura eletrônica e o documento passa para a aba Assinado.'),
    p('certificado', 'Onde posso achar o meu certificado final?', 'Em Mais opções, abra Certificados, escolha o curso no topo da tela e toque em Certificado Final para visualizar e baixar.'),
    p('manual', 'Onde posso achar o manual do estudante?', 'Em Mais opções, abra Documentos e toque na pasta Manual do Estudante. O arquivo abre em tela cheia e pode ser baixado.'),
  ] },
  { id: 'requerimentos', titulo: 'Requerimentos', detalhe: 'Solicitações, documentos e serviços', icone: 'requerimentos', perguntas: [
    p('abrir', 'Como abrir um requerimento?', 'Em Mais opções, abra Requerimentos, toque em novo requerimento, escolha o tipo de solicitação, preencha os dados e envie.'),
    p('acompanhar', 'Como acompanho o andamento do requerimento?', 'Na lista de Requerimentos cada pedido mostra a situação (Em análise, Deferido ou Indeferido). Toque nele para ver o histórico e as respostas da secretaria.'),
    p('prazo', 'Quanto tempo leva para o requerimento ser respondido?', 'O prazo depende do tipo de solicitação e aparece no momento do envio. Você recebe uma notificação quando houver resposta.'),
    p('cancelar', 'Posso cancelar um requerimento?', 'Enquanto o pedido estiver Em análise, é possível entrar em contato com a secretaria pela Central de ajuda e pedir o cancelamento.'),
  ] },
  { id: 'certificados', titulo: 'Certificados', detalhe: 'Cursos, graduação e mais', icone: 'certificados', perguntas: [
    p('baixar', 'Como baixar meu certificado?', 'Abra Certificados, toque no certificado desejado e, na tela cheia, toque no botão de baixar no canto superior direito.'),
    p('quando', 'Quando o certificado fica disponível?', 'Certificados de conclusão são liberados depois do encerramento do curso e da validação pela secretaria. Você é avisado por notificação.'),
    p('cursos', 'Posso ter certificados de mais de um curso?', 'Sim. No topo da tela de Certificados, toque no curso para trocar e ver os certificados de cada matrícula.'),
  ] },
  { id: 'agenda', titulo: 'Agenda digital', detalhe: 'Dados, publicações, privacidade e mais', icone: 'agenda', perguntas: [
    p('publicacoes', 'Como ver as publicações da escola?', 'As publicações da Agenda digital aparecem na Home e nas Notificações, nas abas Avisos e Notícias.'),
    p('fotos', 'Como autorizar o uso de fotos?', 'Em Perfil, abra Aviso legal - Download de fotos para ler o termo e registrar a autorização.'),
    p('privacidade', 'Quem pode ver meus dados na agenda?', 'Somente você, os responsáveis cadastrados e a equipe da escola. A Política de privacidade, em Perfil, explica como os dados são tratados.'),
  ] },
  { id: 'pesquisa', titulo: 'Pesquisa e feedback', detalhe: 'Pesquisa de entrada e saída', icone: 'pesquisa', perguntas: [
    p('obrigatoria', 'Preciso responder todas as pesquisas?', 'As pesquisas são opcionais, mas suas respostas ajudam a melhorar os cursos e o atendimento. Você pode salvar como rascunho e continuar depois.'),
    p('anonima', 'Minhas respostas são anônimas?', 'As respostas são usadas de forma agregada. A equipe só vê a resposta individual quando você mesmo deixa um contato.'),
    p('retorno', 'Como ver o retorno da escola?', 'Quando a escola responde a uma pesquisa, aparece "Temos respostas pra você!" no cartão da pesquisa concluída, em Pesquisas e Feedback.'),
  ] },
  { id: 'desempenho', titulo: 'Desempenho', detalhe: 'Notas, frequências, boletins, plano de aula e mais', icone: 'desempenho', perguntas: [
    p('frequencia', 'Como ver minha frequência?', 'Em Desempenho, escolha o curso e abra a aba Frequência. Toque em Filtrar para ver por unidade curricular.'),
    p('boletim', 'Como baixar o boletim?', 'Na aba Boletim do curso, toque em baixar boletim e escolha o período.'),
    p('plano', 'Onde fica o plano de ensino?', 'Nos cursos técnicos, a aba Plano de Ensino mostra as unidades curriculares, a carga horária e os conteúdos.'),
    p('conceito', 'O que significa o índice acadêmico?', 'O índice acadêmico resume o seu rendimento no período. A aba Índice mostra como ele é calculado.'),
  ] },
  { id: 'documentos', titulo: 'Documentos', detalhe: 'Documentos, calendários e mais', icone: 'documentos', perguntas: [
    p('onde', 'Onde ficam os documentos da instituição?', 'Em Mais opções, abra Documentos. Os arquivos ficam em pastas, como Manual do Estudante e Calendário Acadêmico.'),
    p('baixar', 'Como baixar um documento?', 'Abra o arquivo na pasta e toque no botão de baixar no canto superior direito da tela cheia.'),
    p('pendente', 'Como enviar um documento pendente?', 'Em Mais opções, abra Pendência de Documentação, escolha o curso e o documento, selecione o tipo, anexe até 3 arquivos e toque em Enviar documento.'),
  ] },
  { id: 'rematricula', titulo: 'Rematrícula', detalhe: 'Solicitação, acompanhamento, pagamento...', icone: 'rematricula', perguntas: [
    p('abre', 'Quando abre a rematrícula?', 'O período é divulgado em Notificações e na Home. Fique atento ao aviso "Rematrícula aberta".'),
    p('acompanhar', 'Como acompanhar a solicitação de rematrícula?', 'Em Mais opções, abra Rematrícula. A tela mostra a etapa atual e o que ainda falta.'),
    p('pagamento', 'Como pagar a rematrícula?', 'Depois de concluir as etapas, o boleto ou o cartão aparecem em Financeiro, na aba Cobranças.'),
  ] },
  { id: 'financeiro', titulo: 'Financeiro', detalhe: 'Boletos, IRPF e seus cartões', icone: 'financeiro', perguntas: [
    p('boleto', 'Como pagar um boleto?', 'Em Financeiro, selecione a cobrança e toque em Pagar. Você pode copiar o código de barras ou usar o QR Code.'),
    p('cartao', 'Como cadastrar um cartão?', 'Em Financeiro, abra a aba Meus cartões e toque em Novo cartão. Informe os dados e salve.'),
    p('irpf', 'Como baixar o informe do IRPF?', 'Em Financeiro, toque em IRPF e escolha o ano-base para baixar o informe de pagamentos.'),
  ] },
]

// ── Entrar em contato (49379 e variantes por setor, perfis em Especificações 49836) ──
export type SetorAjuda = 'Financeiro' | 'Pedagógico' | 'Secretaria'
export const setoresAjuda: { id: SetorAjuda; apoio: string; assuntos: string[] }[] = [
  { id: 'Financeiro', apoio: 'Responsável por assuntos de pagamento e cobranças.', assuntos: ['Boletos', 'Descontos', 'Reembolso', 'Declaração IRPF'] },
  { id: 'Pedagógico', apoio: 'Relacionado ao ensino, aprendizagem e acompanhamento acadêmico.', assuntos: ['Notas', 'Frequência', 'Desempenho', 'Dificuldades na aprendizagem'] },
  { id: 'Secretaria', apoio: 'Responsável de processos administrativos, informações e documentação acadêmicas.', assuntos: ['Requerimento', 'Atestado de frequência', 'Declaração de matrícula', 'Justificativa de faltas', 'Certificado/Diploma', 'AAC', 'Rematrícula'] },
]

// Matrículas da folha "Seleção de matrícula" (o Figma repete 1809590 nas duas; a segunda virou 1809591).
export const matriculasAjuda = [
  { id: 'ads', curso: 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas', numero: '1809590', situacao: 'Matriculado' },
  { id: 'tds', curso: 'Técnico de Desenvolvimento de Sistema', numero: '1809591', situacao: 'Concluinte' },
]
// Perfil Responsável: "Perfil para atendimento" (ele ou um dependente) e as matrículas de cada um.
export const perfisAtendimento = [
  { id: 'eu', nome: 'Marina Fernandes (eu)', matriculas: [] as typeof matriculasAjuda },
  { id: 'pedro', nome: 'Pedro Fernandes (dependente)', matriculas: [{ id: 'em', curso: 'Ensino Médio', numero: '2047713', situacao: 'Matriculado' }] },
  { id: 'luiza', nome: 'Luiza Fernandes (dependente)', matriculas: [{ id: 'tec', curso: 'Técnico em Eletromecânica', numero: '2051184', situacao: 'Matriculado' }, { id: 'ai', curso: 'Aprendizagem Industrial', numero: '2051190', situacao: 'Concluinte' }] },
]
// Perfil Inscrição (candidato sem matrícula): o campo vira "Inscrição".
export const inscricoesAjuda = [{ id: 'psi', curso: 'Psicologia - Graduação', numero: '90812', situacao: 'Matriculado' }]

// ── Conversas criadas pelo formulário (a lista do Atendimento as lê na fase 3) ──
export type ConversaNova = { id: string; numero: number; assunto: string; setor: SetorAjuda; mensagem: string; matricula: string; quando: number; anexos: string[] }
let conversasNovas: ConversaNova[] = []
const ouvintesAjuda = new Set<() => void>()
export function useConversasNovas() {
  return useSyncExternalStore((o) => { ouvintesAjuda.add(o); return () => ouvintesAjuda.delete(o) }, () => conversasNovas)
}
export function criarConversa(c: Omit<ConversaNova, 'id' | 'numero' | 'quando'>) {
  const numero = 965 + conversasNovas.length
  conversasNovas = [{ ...c, id: `novo-${numero}`, numero, quando: Date.now() }, ...conversasNovas]
  ouvintesAjuda.forEach((o) => o())
  adicionarConversaNova({ id: `novo-${numero}`, numero, assunto: c.assunto, setor: c.setor, mensagem: c.mensagem })
  return numero
}

export const todasPerguntas = topicosAjuda.flatMap((t) => t.perguntas.map((q) => ({ ...q, topico: t.titulo, topicoId: t.id })))

const semAcento = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
/** Busca no FAQ: perguntas e respostas que contêm o texto (sem acento, sem diferença de maiúsculas). */
export function buscarPerguntas(texto: string) {
  const t = semAcento(texto.trim())
  return t ? todasPerguntas.filter((q) => semAcento(`${q.pergunta} ${q.resposta} ${q.topico}`).includes(t)) : []
}
