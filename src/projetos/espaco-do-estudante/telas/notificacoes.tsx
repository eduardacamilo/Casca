import { useState } from 'react'
import { Settings } from '@/components/icons'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { EmptyState, PageHeader, TelaMobile } from '@/components/wf'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import IconCampaign from '~icons/material-symbols/campaign'
import IconReceipt from '~icons/material-symbols/receipt-long-outline'
import { AbasPilula } from '../design-system/componentes/abas'
import { IconeCabecalho, CabecalhoFolha } from '../design-system/componentes/cabecalhos'
import { FabFechar } from '../design-system/componentes/acoes'
import { Ilustracao } from '../design-system/ilustracoes/ilustracao'
import type { NomeIlustracao } from '../design-system/ilustracoes/catalogo'
import { RodapeEstudante } from './navegacao-estudante'

// Notificações do Estudante (Figma Espaço do Estudante - EducaUI, ↳ Estudante, seção Notificações):
// abas Pendências, Avisos e Notícias; aviso abre em folha, notícia abre em folha com imagem. Dados fictícios.
// Estado de preview "vazio" (seletor da casca) mostra os estados vazios com as ilustrações do EducaUI.
type Aba = 'pendencias' | 'avisos' | 'noticias'
const pendencias = [{ id: 'p1', texto: 'Seu boleto está próximo do vencimento. Faça o pagamento para evitar encargos.', quando: 'Há 3 horas' }]
const avisosIniciais = [
  { id: 'a1', titulo: 'Biblioteca Blumenau - AVISO DE HORÁRIO PARA O DIA 03/01', quando: 'Há 3 horas', texto: 'A biblioteca funcionará das 8h às 12h no dia 03/01. Devoluções podem ser feitas na caixa de autoatendimento.', lido: false },
  { id: 'a2', titulo: 'Biblioteca Blumenau - AVISO DE HORÁRIO PARA O DIA 10/01', quando: '1 dia', texto: 'No dia 10/01 a biblioteca abre às 13h.', lido: true },
]
const noticias = [
  { id: 'n1', mes: 'Out', dia: '14', titulo: 'Vem aí 8º Encontro do nosso Clube de Leitura online', quando: 'Há 3 horas' },
  { id: 'n2', mes: 'Out', dia: '16', titulo: 'Participe do Estudo de Usuários da Rede de Bibliotecas SESI e SENAI SC!', quando: 'Há 3 horas' },
  { id: 'n3', mes: 'Out', dia: '13', titulo: 'Edital de Seleção de Estudantes do Programa Oportuniza Nº 001/2024', quando: 'Há 1 dia' },
]
const vazio: Record<Aba, { ilustracao: NomeIlustracao; texto: string }> = {
  pendencias: { ilustracao: 'vazio-arquivo', texto: 'Nenhuma pendência disponível' },
  avisos: { ilustracao: 'vazio-notificacao', texto: 'Nenhum aviso disponível' },
  noticias: { ilustracao: 'vazio-registro', texto: 'Nenhuma notícia disponível' },
}

export default function NotificacoesEstudante() {
  const semDados = useScreenStatus() === 'vazio'
  const [aba, setAba] = useState<Aba>('avisos')
  const [avisos, setAvisos] = useState(avisosIniciais)
  const [aviso, setAviso] = useState<(typeof avisosIniciais)[number] | null>(null)
  const [noticia, setNoticia] = useState<(typeof noticias)[number] | null>(null)
  const listaPendencias = semDados ? [] : pendencias
  const listaAvisos = semDados ? [] : avisos
  const listaNoticias = semDados ? [] : noticias
  const abrirAviso = (a: (typeof avisosIniciais)[number]) => { setAviso(a); setAvisos((lista) => lista.map((x) => x.id === a.id ? { ...x, lido: true } : x)) }
  const vazia = (aba === 'pendencias' && !listaPendencias.length) || (aba === 'avisos' && !listaAvisos.length) || (aba === 'noticias' && !listaNoticias.length)
  return <>
    {!modoMobile && <PageHeader title="Notificações" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" rodape={<RodapeEstudante ativo="notificacoes" />}>
      <div className="flex items-center justify-between px-4 pt-2">
        <h1 className="text-[22px] leading-7 font-semibold !text-[#15161F]">Notificações</h1>
        <IconeCabecalho rotulo="Configurar notificações"><Settings /></IconeCabecalho>
      </div>
      <AbasPilula className="px-4 py-3" rotulo="Tipos de notificação" valor={aba} onChange={(id) => setAba(id as Aba)} abas={[
        { id: 'pendencias', rotulo: 'Pendências', aviso: listaPendencias.length > 0 },
        { id: 'avisos', rotulo: 'Avisos', aviso: listaAvisos.some((a) => !a.lido) },
        { id: 'noticias', rotulo: 'Notícias' },
      ]} />
      {vazia && <EmptyState semBorda ilustracao={<Ilustracao nome={vazio[aba].ilustracao} tamanho={96} />} title={vazio[aba].texto} />}

      {aba === 'pendencias' && <ul className="space-y-2 px-4">{listaPendencias.map((p) => <li key={p.id} className="flex gap-4 rounded-xl bg-[#F2F4F6] p-3">
        <IconReceipt className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
        <span><span className="block text-sm leading-5 text-[#15161F]">{p.texto}</span><span className="mt-1 block text-xs leading-4 text-[#8B8B97]">{p.quando}</span></span>
      </li>)}</ul>}

      {aba === 'avisos' && listaAvisos.length > 0 && <>
        <button type="button" onClick={() => setAvisos((lista) => lista.map((a) => ({ ...a, lido: true })))} className="px-4 pb-3 text-sm leading-5 font-medium text-primary">Marcar como lidas</button>
        <ul>{listaAvisos.map((a) => <li key={a.id}><button type="button" onClick={() => abrirAviso(a)} className={cn('relative flex w-full gap-4 px-4 py-4 text-left transition-colors active:bg-[#15161F]/[0.08]', !a.lido && 'bg-[#F2F4F6]')}>
          {!a.lido && <span className="absolute top-1/2 left-1.5 size-1.5 -translate-y-1/2 rounded-full bg-primary" aria-label="não lido" />}
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F86EAB] text-white"><IconCampaign className="size-6" aria-hidden /></span>
          <span className="min-w-0 flex-1 text-sm leading-5 font-bold text-[#15161F]">{a.titulo}</span>
          <span className="shrink-0 text-xs leading-4 text-[#8B8B97]">{a.quando}</span>
        </button></li>)}</ul>
      </>}

      {aba === 'noticias' && <ul className="space-y-2 px-4 pt-1">{listaNoticias.map((n) => <li key={n.id}><button type="button" onClick={() => setNoticia(n)} className="flex w-full items-center gap-3 rounded-xl border border-[#E1E7F8] bg-white p-2 text-left transition-colors active:bg-[#15161F]/[0.04]">
        <span className="grid h-[58px] w-12 shrink-0 place-content-center rounded-lg bg-[#F9E0F1] text-center text-[#F86EAB]"><span className="text-sm leading-5 font-medium">{n.mes}</span><span className="text-xl leading-6">{n.dia}</span></span>
        <span className="min-w-0"><span className="block text-sm leading-5 font-medium text-[#15161F]">{n.titulo}</span><span className="mt-0.5 block text-xs leading-4 text-[#8B8B97]">{n.quando}</span></span>
      </button></li>)}</ul>}
    </TelaMobile>

    <Dialog open={!!aviso} onOpenChange={(aberto) => !aberto && setAviso(null)}>
      <DialogContent showCloseButton={false} className="gap-0 p-0">
        <CabecalhoFolha titulo="Aviso" tipo="fechar" onFechar={() => setAviso(null)} className="border-0" />
        <div className="space-y-1 px-4 pt-2 pb-8">
          <DialogTitle className="text-[22px] leading-7 font-normal !text-[#15161F]">{aviso?.titulo}</DialogTitle>
          <p className="text-sm leading-5 text-[#8B8B97]">{aviso?.quando}</p>
          <p className="pt-5 text-sm leading-5 text-[#15161F]">{aviso?.texto}</p>
        </div>
      </DialogContent>
    </Dialog>

    <Dialog open={!!noticia} onOpenChange={(aberto) => !aberto && setNoticia(null)}>
      <DialogContent showCloseButton={false} className="gap-0 overflow-hidden p-0">
        <div className="relative h-36 bg-gradient-to-br from-[var(--edu-p-900)] via-[var(--edu-p-600)] to-[#F86EAB]">
          <FabFechar className="absolute top-1 right-1" onClick={() => setNoticia(null)} />
        </div>
        <div className="space-y-1 px-4 pt-4 pb-8">
          <DialogTitle className="text-[22px] leading-7 font-normal !text-[#15161F]">{noticia?.titulo}</DialogTitle>
          <p className="text-sm leading-5 text-[#8B8B97]">{noticia?.quando}</p>
          <p className="pt-5 text-sm leading-5 text-[#15161F]">Prepare-se para mais uma experiência literária! O encontro acontece online, às 18h30. Participe e compartilhe suas reflexões sobre a leitura.</p>
          <p className="pt-3 text-sm leading-5 text-[#15161F]">#rededebibliotecassesisenai #incentivoaleitura</p>
        </div>
      </DialogContent>
    </Dialog>
  </>
}
