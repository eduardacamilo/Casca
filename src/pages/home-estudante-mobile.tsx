import { useState } from 'react'
import { Bell, BookMarked, ChartColumn, ChevronDown, ClipboardCheck, EllipsisVertical, GraduationCap, Headset, House, Image as ImageIcon, Mail, MessageSquareText, PenLine, Search, User, Wallet } from '@/components/icons'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { PageHeader, TelaMobile, type AbaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'

// Tela de teste: "Home - Main" do Espaço do Estudante (Figma EducaUI, node 96862:8736), em formato mobile.
// Dados fictícios; imagens do blog substituídas por espaços reservados.
const abas: AbaMobile[] = [
  { id: 'inicio', rotulo: 'Início', icone: House },
  { id: 'desempenho', rotulo: 'Desempenho', icone: ChartColumn },
  { id: 'financeiro', rotulo: 'Financeiro', icone: Wallet },
  { id: 'notificacoes', rotulo: 'Notificações', icone: Bell },
  { id: 'perfil', rotulo: 'Perfil', icone: User },
]

const atalhos = [
  { rotulo: 'Requerimentos', icone: ClipboardCheck },
  { rotulo: 'Certificados', icone: BookMarked },
  { rotulo: 'Assinaturas', icone: PenLine },
  { rotulo: 'Mais opções', icone: EllipsisVertical },
]

const aulas = [
  { titulo: 'Ciências Humanas e Sociais Aplic…', hora: '07:10', sala: 'TJ - LABINFO - 01 OK', cor: 'bg-fuchsia-600' },
  { titulo: 'Matemática e suas Tecnologias I', hora: '08:10', sala: 'TJ - LABINFO - 01 OK', cor: 'bg-success' },
  { titulo: 'Mundo do Trabalho', hora: '09:10', sala: 'TJ - LABINFO - 01 OK', cor: 'bg-primary' },
]

const notas = [
  { disciplina: 'Mundo do Trabalho', media: '5,00', faltas: '3' },
  { disciplina: 'Matemática', media: '5,00', faltas: '1' },
]

const posts = [
  { categoria: 'Tecnologia', quando: 'Há 3 horas', titulo: 'Vem aí 8º Encontro do nosso Clube de Leitura online' },
  { categoria: 'Saúde', quando: 'Há 1 dia', titulo: 'Avanços na Saúde: Novas Inovações Transformam Cuidados Médicos' },
  { categoria: 'Tecnologia', quando: 'Há 1 dia', titulo: 'Apple oferece tecnologias ainda mais poderosas aos desenvolvedores para melhorar a experiência dos apps' },
]

export default function HomeEstudanteMobile() {
  const [aba, setAba] = useState('inicio')
  const [busca, setBusca] = useState('')
  return (
    <>
      {!modoMobile && <>
      <PageHeader title="Home do Estudante" />
      <div className="mb-6 rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
        <p><strong className="text-foreground">Tela de teste</strong> reproduzida do Figma (Espaço do Estudante - EducaUI, <code>Home - Main</code>), dentro da moldura de celular (<code>TelaMobile</code>). Dados fictícios.</p>
      </div>
      </>}
      <TelaMobile
        classeTopo="bg-primary text-primary-foreground"
        inicio={
          <>
            <Avatar className="size-10 shrink-0"><AvatarFallback>TF</AvatarFallback></Avatar>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-title-md font-semibold">Talya Fernandes</span>
              <button type="button" className="flex items-center gap-0.5 text-label-md text-white/80">Matrícula: 123321 <ChevronDown className="size-3.5" /></button>
            </span>
          </>
        }
        acoes={
          <>
            <button type="button" aria-label="Ajuda" className="flex size-11 items-center justify-center rounded-full"><MessageSquareText className="size-6" /></button>
            <button type="button" aria-label="Notificações: 2 novas" className="relative flex size-11 items-center justify-center rounded-full">
              <Bell className="size-6" />
              <span className="absolute top-2 right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-label-sm text-white">2</span>
            </button>
          </>
        }
        semMargem
        alturaClassName="h-[720px]"
        conteudoClassName="bg-muted"
        abas={abas}
        abaAtiva={aba}
        onAba={setAba}
        flutuante={
          <button type="button" aria-label="Suporte" className="relative flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
            <Headset className="size-6" />
            <span className="absolute -top-0.5 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-label-sm text-white">5</span>
          </button>
        }
      >
        {/* Cabeçalho azul */}
        {/* Continuação azul do cabeçalho (rola com o conteúdo): busca e atalhos */}
        <section className="rounded-b-2xl bg-primary px-4 pt-2 pb-4 text-primary-foreground">
          <label className="flex w-full items-center gap-3 rounded-full bg-black/20 px-3 py-2.5 text-body-md">
            <Search className="size-4 shrink-0 text-white" />
            <input type="search" enterKeyHint="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Não achou algo? Busque aqui!" aria-label="Buscar" className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-white/70" />
          </label>
          <div className="mt-4 flex justify-between gap-2">
            {atalhos.map(({ rotulo, icone: Icone }) => (
              <button key={rotulo} type="button" className="flex w-[72px] flex-col items-center gap-2 text-center text-label-md font-semibold">
                <span className="flex h-11 w-full items-center justify-center rounded-full bg-black/20"><Icone className="size-5" /></span>
                {rotulo}
              </button>
            ))}
          </div>
        </section>

        <div className="space-y-6 p-4">
          {/* Quadro de horário */}
          <section className="space-y-3">
            <h3 className="text-title-md font-semibold">Quadro de horário <span className="ml-1 font-medium text-muted-foreground">Hoje</span></h3>
            <div className="flex gap-3 overflow-x-auto">
              <div className="flex w-[304px] shrink-0 gap-3 rounded-xl bg-card p-4">
                <div className="flex w-12 shrink-0 flex-col">
                  <span className="text-body-md font-medium">Qua</span>
                  <span className="text-display-sm leading-none">23</span>
                  <span className="mt-auto text-body-sm text-muted-foreground">4 eventos</span>
                </div>
                <ul className="min-w-0 flex-1 space-y-2">
                  {aulas.map((aula) => (
                    <li key={aula.titulo} className={`rounded-lg px-2 py-1 text-white ${aula.cor}`}>
                      <p className="truncate text-label-sm font-semibold">{aula.titulo}</p>
                      <p className="flex justify-between gap-2 text-label-sm"><span>{aula.hora}</span><span>{aula.sala}</span></p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-10 shrink-0 rounded-xl bg-card" aria-hidden="true" />
            </div>
          </section>

          {/* Acessar */}
          <section className="space-y-3">
            <h3 className="text-title-md font-semibold">Acessar</h3>
            <div className="grid grid-cols-2 gap-2">
              <a className="row-span-2 flex flex-col justify-between gap-6 rounded-xl bg-primary p-4 text-primary-foreground" href="#ava" onClick={(e) => e.preventDefault()}>
                <span className="flex size-10 items-center justify-center rounded-lg bg-white text-primary"><GraduationCap className="size-6" /></span>
                <span>
                  <strong className="block text-title-md">Ambiente Virtual de Aprendizagem (AVA)</strong>
                  <span className="mt-1 block text-body-sm text-white/80">Atividades, trabalhos, avaliações e mais</span>
                </span>
              </a>
              {[{ rotulo: 'E-mail estudantil', icone: Mail }, { rotulo: 'Biblioteca', icone: BookMarked }].map(({ rotulo, icone: Icone }) => (
                <a key={rotulo} href="#acesso" onClick={(e) => e.preventDefault()} className="flex flex-col justify-between gap-4 rounded-xl bg-card p-4">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-muted text-primary"><Icone className="size-5" /></span>
                  <strong className="text-title-sm">{rotulo}</strong>
                </a>
              ))}
            </div>
          </section>

          {/* Notas */}
          <section className="space-y-3">
            <h3 className="text-title-md font-semibold">Notas</h3>
            <div className="rounded-xl bg-card p-3">
              <div className="flex gap-3 overflow-x-auto">
                {notas.map((nota) => (
                  <div key={nota.disciplina} className="w-[200px] shrink-0 rounded-xl border border-outline-variant p-2">
                    <p className="inline-flex items-center gap-2 rounded-lg bg-accent px-3 py-1.5 text-label-lg font-semibold"><ChartColumn className="size-4 text-primary" />{nota.disciplina}</p>
                    <div className="mt-3 grid grid-cols-2 divide-x text-center">
                      <div><p className="text-title-md font-semibold">{nota.media}</p><p className="text-label-md text-muted-foreground">Média parcial</p></div>
                      <div><p className="text-title-md font-semibold">{nota.faltas}</p><p className="text-label-md text-muted-foreground">Faltas</p></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Blog */}
          <section className="space-y-3">
            <h3 className="text-title-md font-semibold">Blog SESI SENAI</h3>
            <ul className="space-y-5">
              {posts.map((post) => (
                <li key={post.titulo} className="flex gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="flex justify-between gap-2 text-label-md"><strong className="text-primary">{post.categoria}</strong><span className="text-muted-foreground">{post.quando}</span></p>
                    <p className="mt-1 text-body-lg">{post.titulo}</p>
                  </div>
                  <div className="flex h-24 w-[76px] shrink-0 items-center justify-center rounded-lg bg-card text-muted-foreground" aria-hidden="true"><ImageIcon className="size-6" /></div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </TelaMobile>
    </>
  )
}
