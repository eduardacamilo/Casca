import { Link } from 'react-router-dom'
import { ChevronRight, GraduationCap } from '@/components/icons'
import { PageHeader } from '@/components/wf'
import { telasEspacoDoEstudante } from '../telas'

// Página inicial do Espaço do Estudante na casca (rota '/'): substitui o "Bem-vindo ao ProtoShell" quando este
// projeto está ativo. Lista as telas do projeto para começar a navegação.
export default function InicioEspacoDoEstudante() {
  const telas = telasEspacoDoEstudante.filter((tela) => tela.path !== '/' && !tela.hidden)
  return (
    <>
      <PageHeader title="Espaço do Estudante" tituloOculto />
      <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center text-center">
        <GraduationCap className="mb-4 size-16 text-primary" />
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Espaço do Estudante</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">Protótipo navegável do app e portal do estudante SESI/SENAI, com o Design System EducaUI.</p>
      </div>
      <div className="mx-auto mt-10 grid w-full max-w-3xl gap-3">
        <h2 className="text-sm font-semibold text-muted-foreground">Telas do projeto</h2>
        {telas.map((tela) => <Link key={tela.path} to={tela.path} className="flex items-center gap-3 rounded-xl border bg-card p-4 text-left transition-colors hover:border-primary">
          <tela.icon className="size-5 text-primary" aria-hidden />
          <span className="min-w-0 flex-1 font-medium">{tela.title}</span>
          <ChevronRight className="size-5 text-muted-foreground" aria-hidden />
        </Link>)}
      </div>
    </>
  )
}
