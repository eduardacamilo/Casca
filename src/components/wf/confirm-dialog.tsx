import { useState } from 'react'
import type { ReactNode } from 'react'
import { Ban, Trash2 } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

type Pedido = { titulo: string; descricao?: string; acao?: string; fechar?: string; ilustracao?: ReactNode; onConfirmar: () => void }
const ACAO_DESTRUTIVA = /\b(excluir|remover|cancelar|inativar|apagar|deletar)\b/i
const ACAO_DE_EXCLUSAO = /\b(excluir|remover|apagar|deletar)\b/i
const INICIO_ACAO = /^(Excluir|Remover|Cancelar|Inativar|Apagar|Deletar)\b/i

// Confirmação em modal (padrão do sistema para excluir/inativar; não usar confirm() nativo).
//   const { confirmar, dialogo } = useConfirmar()
//   confirmar({ titulo: 'Excluir X?', onConfirmar: () => remove(id) })  … e renderizar {dialogo}
export function useConfirmar() {
  const [pedido, setPedido] = useState<Pedido | null>(null)
  const destrutivo = !!pedido && ACAO_DESTRUTIVA.test(`${pedido.acao ?? ''} ${pedido.titulo}`)
  const confirmar = (novo: Pedido) => {
    const textoDaAcao = `${novo.acao ?? ''} ${novo.titulo}`
    const destrutivo = ACAO_DESTRUTIVA.test(textoDaAcao)
    const Icone = ACAO_DE_EXCLUSAO.test(textoDaAcao) ? Trash2 : Ban
    const ilustracao = novo.ilustracao ?? (destrutivo && (
      <span className="flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive ring-1 ring-destructive/20">
        <Icone className="size-7" />
      </span>
    ))
    setPedido({ ...novo, ilustracao })
  }
  const dialogo = (
    <Dialog open={!!pedido} onOpenChange={(v) => !v && setPedido(null)}>
      <DialogContent data-component="confirm-dialog" className="sm:max-w-sm">
        {pedido?.ilustracao && <div className="flex justify-center pt-2">{pedido.ilustracao}</div>}
        <DialogHeader>
          <DialogTitle>{pedido?.titulo}</DialogTitle>
          {pedido?.descricao && <DialogDescription>{pedido.descricao}</DialogDescription>}
        </DialogHeader>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setPedido(null)}>{pedido?.fechar ?? 'Cancelar'}</Button>
          <Button variant={destrutivo ? 'destructive' : 'default'} onClick={() => (pedido?.onConfirmar(), setPedido(null))}>{pedido?.acao ?? pedido?.titulo.match(INICIO_ACAO)?.[1] ?? 'Confirmar'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
  return { confirmar, dialogo }
}
