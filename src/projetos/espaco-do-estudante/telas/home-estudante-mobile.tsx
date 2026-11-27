import { useState, type ReactNode } from 'react'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { storageKey } from '@/lib/storage-key'
import { Check, ChevronDown, EllipsisVertical, MessageSquareText, Search } from '@/components/icons'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import IconAssignment from '~icons/material-symbols/assignment-turned-in'
import IconBook from '~icons/material-symbols/book-2'
import IconSignature from '~icons/material-symbols/signature'
import IconSchool from '~icons/material-symbols/school'
import IconMail from '~icons/material-symbols/mail'
import IconLibrary from '~icons/material-symbols/local-library'
import IconChart from '~icons/material-symbols/bar-chart'
import { IconeDestaque, IconeEduca } from '../design-system/icones/icone-educa'
import { MarcadorBadge } from '../design-system/componentes/chips'
import { RodapeEstudante } from './navegacao-estudante'
import { FolhaNoticia, type Noticia } from './folha-noticia'
import { FolhaCurso, MenuMaisOpcoes } from './home-extras'
import { Carrossel } from '../design-system/componentes/carrossel'

// Home do Estudante (Figma Espaço do Estudante - EducaUI, ↳ Estudante, "Home - Main", nó 96862:8736), montada com os
// componentes do EducaUI. A cor principal acompanha o tema do curso (subperfil do Estudante na casca). Dados fictícios;
// fotos substituídas por degradês.
const matriculas = [{ id: '123321', curso: 'Técnico em Sistemas de Energia Renovável' }, { id: '998877', curso: 'Inglês Básico' }]
const atalhos = [
  { id: 'requerimentos', rotulo: 'Requerimentos', icone: <IconAssignment /> },
  { id: 'certificados', rotulo: 'Certificados', icone: <IconBook /> },
  { id: 'assinaturas', rotulo: 'Assinaturas', icone: <IconSignature /> },
  { id: 'mais', rotulo: 'Mais opções', icone: <EllipsisVertical /> },
]
// Avisos em destaque (Figma "Modal sheet - Aviso"): abrem uma vez por sessão ao entrar na Home, com 1/N e setas.
const avisos: Noticia[] = [
  { id: 'v1', titulo: 'Vem aí 8º Encontro do nosso Clube de Leitura online', quando: 'Há 3 horas' },
  { id: 'v2', titulo: 'Meia-entrada só com o legítimo Documento do Estudante', quando: 'Há 1 dia', texto: <p>A Carteira de Estudante padronizada pelas entidades nacionais garante a meia-entrada. Solicite pelo app.</p> },
  { id: 'v3', titulo: 'Rematrícula aberta até 15/12', quando: 'Há 2 dias', texto: <p>Renove sua matrícula pelo app, no menu Rematrícula.</p> },
]
const banners = ['from-[var(--edu-p-900)] to-[var(--edu-p-500)]', 'from-[#F86EAB] to-[#6F3FCF]', 'from-[#27862C] to-[#3A9A87]', 'from-[#D7641D] to-[#FFB689]']
const chaveAviso = storageKey('home-estudante:avisos-vistos')
const avisosJaVistos = () => { try { return sessionStorage.getItem(chaveAviso) === '1' } catch { return true } }
const aulas = [
  { titulo: 'Ciências Humanas e Sociais Aplicadas', hora: '07:10', sala: 'TJ - LABINFO - 01 OK', cor: '#C243B5' },
  { titulo: 'Matemática e suas Tecnologias I', hora: '08:10', sala: 'TJ - LABINFO - 01 OK', cor: '#43A047' },
  { titulo: 'Mundo do Trabalho', hora: '09:10', sala: 'TJ - LABINFO - 01 OK', cor: 'var(--edu-p-600)' },
]
const notas = [
  { disciplina: 'Mundo do Trabalho', media: '5,00', faltas: '3', cor: '#6F3FCF', fundo: '#EEE4FF' },
  { disciplina: 'Matemática', media: '5,00', faltas: '1', cor: '#27862C', fundo: '#D0FFD2' },
  { disciplina: 'Linguagens', media: '7,50', faltas: '0', cor: '#D7641D', fundo: '#FFEDE0' },
]
const posts: (Noticia & { categoria: string; imagem: string })[] = [
  { id: 'b1', categoria: 'Tecnologia', quando: 'Há 3 horas', titulo: 'Vem aí 8º Encontro do nosso Clube de Leitura online', imagem: 'from-[#000533] to-[#5166FF]' },
  { id: 'b2', categoria: 'Saúde', quando: 'Há 1 dia', titulo: 'Avanços na Saúde: Novas Inovações Transformam Cuidados Médicos', imagem: 'from-[#D6EDFF] to-[#107CD1]' },
  { id: 'b3', categoria: 'Tecnologia', quando: 'Há 1 dia', titulo: 'Apple oferece tecnologias ainda mais poderosas aos desenvolvedores para melhorar a experiência dos apps', imagem: 'from-[#15161F] to-[#F86EAB]' },
]

function Secao({ titulo, apoio, children, className }: { titulo: string; apoio?: string; children: ReactNode; className?: string }) {
  return <section className={cn('space-y-3', className)}>
    <h2 className="px-4 text-base leading-6 font-bold !text-[#15161F]">{titulo}{apoio && <span className="ml-3 font-normal text-[#8B8B97]">{apoio}</span>}</h2>
    {children}
  </section>
}

export default function HomeEstudanteMobile() {
  const [matricula, setMatricula] = useState(matriculas[0].id)
  const [post, setPost] = useState<(typeof posts)[number] | null>(null)
  const indice = post ? posts.indexOf(post) : -1
  // Estado de preview "sem-notas" (estudante novo, Figma Home de 1380px): sem Notas, com o banner de desconto em curso.
  const semNotas = useScreenStatus() === 'sem-notas'
  const [menu, setMenu] = useState(false)
  const [curso, setCurso] = useState(false)
  const [aviso, setAviso] = useState<number | null>(() => avisosJaVistos() ? null : 0)
  const fecharAviso = () => { setAviso(null); try { sessionStorage.setItem(chaveAviso, '1') } catch { /* sem armazenamento */ } }
  return (
    <>
      {!modoMobile && <>
        <PageHeader title="Home do Estudante" />
        <p className="mb-6 rounded-xl border border-dashed p-4 text-sm text-muted-foreground"><strong className="text-foreground">Home do app</strong> do Figma (Espaço do Estudante - EducaUI, <code>Home - Main</code>), com os componentes do EducaUI. Troque o curso no subperfil do Estudante para ver o tema. Dados fictícios.</p>
      </>}
      <TelaMobile barraSuperior={false} classeTopo="bg-[var(--edu-p-600)]" semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={<RodapeEstudante ativo="inicio" />}
        flutuante={<button type="button" aria-label="Suporte: 5 mensagens" title="Suporte" className="relative grid size-11 place-items-center rounded-full bg-white shadow-md active:scale-95">
          <IconeEduca nome="paginas-suporte" tamanho={30} style={{ color: 'var(--edu-p-600)' }} />
          <span className="absolute -top-1 -right-1"><MarcadorBadge valor={5} hierarquia="alerta" tamanho="sm" /></span>
        </button>}>

        {/* Cabeçalho azul (cor principal do tema) */}
        <header className="space-y-4 rounded-b-2xl bg-[var(--edu-p-600)] px-4 pt-3 pb-4 text-white">
          <div className="flex items-center gap-3">
            <Avatar className="size-10 shrink-0 ring-2 ring-white/40"><AvatarFallback className="bg-[#FFEDE0] text-[#883400]">TF</AvatarFallback></Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xl leading-7 font-bold">Talya Fernandes</p>
              <DropdownMenu>
                <DropdownMenuTrigger render={<button type="button" className="mt-0.5 inline-flex h-6 items-center gap-1 rounded-full bg-[var(--edu-p-800)] px-2.5 text-xs leading-4 font-medium text-white" />}>
                  Matrícula: {matricula}<ChevronDown className="size-4" aria-hidden />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-72">
                  {matriculas.map((m) => <DropdownMenuItem key={m.id} onClick={() => setMatricula(m.id)} className="items-start">
                    <Check className={cn('mt-0.5 size-4', m.id !== matricula && 'invisible')} aria-hidden />
                    <span><span className="block font-medium">Matrícula {m.id}</span><span className="block text-xs text-muted-foreground">{m.curso}</span></span>
                  </DropdownMenuItem>)}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <button type="button" className="flex items-center gap-1.5 rounded-full px-2 py-1 text-sm hover:bg-white/10">Ajuda <MessageSquareText className="size-5" aria-hidden /></button>
          </div>
          <label className="flex h-9 items-center gap-3 rounded-full bg-[var(--edu-p-800)] px-3">
            <Search className="size-5 shrink-0" aria-hidden />
            <input type="search" placeholder="Não achou algo? Busque aqui!" className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/60" />
          </label>
          <nav aria-label="Atalhos" className="grid grid-cols-4 gap-2">
            {atalhos.map((a) => <button key={a.rotulo} type="button" onClick={() => a.id === 'mais' && setMenu(true)} className="flex flex-col items-center gap-2 text-xs leading-4 font-medium active:scale-95">
              <span className="grid h-11 w-full place-items-center rounded-full bg-[var(--edu-p-800)] [&_svg]:size-6">{a.icone}</span>{a.rotulo}
            </button>)}
          </nav>
        </header>

        <div className="space-y-6 py-4">
          <Secao titulo="Quadro de horário" apoio="Hoje">
            <div className="flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
              <article className="flex w-[304px] shrink-0 gap-4 rounded-xl bg-white p-4">
                <div className="flex w-14 shrink-0 flex-col">
                  <span className="text-sm text-[#15161F]">Qua</span>
                  <span className="text-[32px] leading-10 text-[#15161F]">23</span>
                  <span className="mt-auto text-xs whitespace-nowrap text-[#8B8B97]">4 eventos</span>
                </div>
                <ul className="min-w-0 flex-1 space-y-1.5">{aulas.map((a) => <li key={a.titulo} className="rounded-md px-2 py-1 text-white" style={{ background: a.cor }}>
                  <p className="truncate text-[11px] leading-4 font-bold">{a.titulo}</p>
                  <p className="flex justify-between gap-2 text-[10px] leading-3"><span>{a.hora}</span><span className="truncate">{a.sala}</span></p>
                </li>)}</ul>
              </article>
              <button type="button" className="relative w-32 shrink-0 overflow-hidden rounded-xl bg-white p-4 text-left">
                <span className="relative z-10 text-sm leading-5 font-bold text-[#15161F]">Identificação Estudantil</span>
                <span aria-hidden className="absolute -right-6 -bottom-6 size-24 rounded-full bg-gradient-to-br from-[#F86EAB] to-[var(--edu-p-600)] opacity-80" />
              </button>
            </div>
          </Secao>

          <Secao titulo="Acessar">
            <div className="grid grid-cols-[1.1fr_1fr] gap-2 px-4">
              <button type="button" className="relative flex flex-col justify-end gap-1 overflow-hidden rounded-xl bg-[var(--edu-p-600)] p-4 text-left text-white active:scale-[0.98]">
                <span className="mb-auto grid size-10 place-items-center rounded-lg bg-white text-[var(--edu-p-600)]"><IconSchool className="size-6" aria-hidden /></span>
                <span aria-hidden className="absolute -top-4 -right-8 size-32 rotate-12 rounded-3xl bg-white/10" />
                <span className="pt-8 text-base leading-6 font-bold">Ambiente Virtual de Aprendizagem (AVA)</span>
                <span className="text-xs leading-4 text-white/80">Atividades, trabalhos, avaliações e mais</span>
              </button>
              <div className="grid gap-2">
                {[{ rotulo: 'E-mail estudantil', icone: IconMail }, { rotulo: 'Biblioteca', icone: IconLibrary }].map((l) => <button key={l.rotulo} type="button" className="flex flex-col items-start gap-3 rounded-xl bg-white p-3 text-left active:scale-[0.98]">
                  <IconeDestaque icone={l.icone} hierarquia="neutra" tamanho="sm" />
                  <span className="text-sm leading-5 font-bold text-[#15161F]">{l.rotulo}</span>
                </button>)}
              </div>
            </div>
          </Secao>

          {semNotas && <button type="button" onClick={() => setCurso(true)} className="relative mx-4 flex h-[90px] w-[calc(100%-32px)] items-center overflow-hidden rounded-xl bg-gradient-to-r from-[#107CD1] to-[#86C9FF] p-4 text-left active:scale-[0.99]">
            <span className="relative z-10 max-w-[180px] text-xs leading-4 font-bold text-white">Descubra as possibilidades do seu futuro, e ganhe até 30% de desconto</span>
            <span aria-hidden className="absolute top-2 -right-2 grid h-20 w-28 rotate-12 place-items-center rounded-xl border-2 border-dashed border-[var(--edu-p-600)] bg-white/90 text-3xl font-bold text-[var(--edu-p-600)]">30<span className="text-base">%</span></span>
          </button>}

          {!semNotas && <Secao titulo="Notas">
            <div className="mx-4 rounded-2xl bg-white py-4">
              <div className="flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
                {notas.map((n) => <article key={n.disciplina} className="w-[196px] shrink-0 rounded-xl border border-[#E1E7F8] p-2">
                  <p className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm leading-5 font-bold text-[#15161F]" style={{ background: n.fundo }}><IconChart className="size-[18px] shrink-0" style={{ color: n.cor }} aria-hidden /><span className="truncate">{n.disciplina}</span></p>
                  <dl className="mt-2 grid grid-cols-2 divide-x divide-[#E1E7F8] text-center">
                    <div><dd className="text-base leading-6 font-bold text-[#15161F]">{n.media}</dd><dt className="text-xs leading-4 text-[#8B8B97]">Média parcial</dt></div>
                    <div><dd className="text-base leading-6 font-bold text-[#15161F]">{n.faltas}</dd><dt className="text-xs leading-4 text-[#8B8B97]">Faltas</dt></div>
                  </dl>
                </article>)}
              </div>
            </div>
          </Secao>}

          {!semNotas && <Carrossel layout="destaque" larguraItem={328} altura={128} pontos rotulo="Destaques" className="-mx-0">
            {banners.map((b, i) => <div key={b} className={`flex h-full items-end bg-gradient-to-br p-4 text-sm font-bold text-white ${b}`}>Destaque {i + 1}</div>)}
          </Carrossel>}

          <Secao titulo="Blog SESI SENAI">
            <ul className="space-y-4 px-4">
              {posts.map((p) => <li key={p.id}><button type="button" onClick={() => setPost(p)} className="flex w-full gap-4 text-left active:opacity-80">
                <span className="min-w-0 flex-1">
                  <span className="flex justify-between gap-2 text-xs leading-4"><span className="font-bold text-[var(--edu-p-600)]">{p.categoria}</span><span className="text-[#8B8B97]">{p.quando}</span></span>
                  <span className="mt-1 line-clamp-4 block text-base leading-6 text-[#15161F]">{p.titulo}</span>
                </span>
                <span aria-hidden className={cn('size-[76px] shrink-0 rounded-lg bg-gradient-to-br', p.imagem)} />
              </button></li>)}
            </ul>
          </Secao>
        </div>
      </TelaMobile>
      <MenuMaisOpcoes aberto={menu} onFechar={() => setMenu(false)} />
      <FolhaCurso aberto={curso} onFechar={() => setCurso(false)} />
      <FolhaNoticia noticia={aviso !== null ? avisos[aviso] : null} onFechar={fecharAviso} paginacao={aviso !== null ? { atual: aviso + 1, total: avisos.length, onAnterior: () => setAviso(Math.max(0, aviso - 1)), onProxima: () => setAviso(Math.min(avisos.length - 1, aviso + 1)) } : undefined} />
      <FolhaNoticia noticia={post} onFechar={() => setPost(null)} paginacao={post ? { atual: indice + 1, total: posts.length, onAnterior: () => setPost(posts[indice - 1] ?? post), onProxima: () => setPost(posts[indice + 1] ?? post) } : undefined} />
    </>
  )
}
