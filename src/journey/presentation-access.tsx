import { useState, type FormEvent, type ReactNode } from 'react'
import { LockKeyhole } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { apresentacao, appProduct } from '@/projeto'
import { acessoLiberado, conferirSenha, liberarAcesso } from './presentation-mode'

// Barreira de acesso de demonstração do modo de apresentação. Sem `senhaHash` em src/projeto.ts, abre direto.
// NÃO é segurança (ver src/journey/presentation-mode.ts).
export function PresentationAccess({ children }: { children: ReactNode }) {
  const hash = apresentacao.senhaHash
  const [liberado, setLiberado] = useState(() => !hash || acessoLiberado(hash))
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState(false)
  const [conferindo, setConferindo] = useState(false)
  if (liberado || !hash) return <>{children}</>
  const entrar = async (e: FormEvent) => {
    e.preventDefault()
    setConferindo(true)
    const ok = await conferirSenha(senha, hash)
    setConferindo(false)
    if (ok) { liberarAcesso(hash); setLiberado(true) } else setErro(true)
  }
  return (
    <main className="dark flex h-svh items-center justify-center bg-[#0b0c0e] p-4 text-foreground">
      <form onSubmit={entrar} className="w-full max-w-sm space-y-4 rounded-xl border border-white/10 bg-[#16181c] p-6">
        <div className="flex items-center gap-2"><LockKeyhole className="size-5 opacity-70" /><h1 className="text-base font-semibold">{appProduct}</h1></div>
        <p className="text-sm text-muted-foreground">Digite a senha de acesso para ver a apresentação do protótipo.</p>
        <Input type="password" autoFocus aria-label="Senha de acesso" value={senha} onChange={(e) => { setSenha(e.target.value); setErro(false) }} aria-invalid={erro || undefined} />
        {erro && <p className="text-sm text-destructive">Senha incorreta.</p>}
        <Button type="submit" className="w-full" disabled={!senha || conferindo}>{conferindo ? 'Conferindo…' : 'Entrar'}</Button>
      </form>
    </main>
  )
}
