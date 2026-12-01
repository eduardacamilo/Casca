import { useState, type ReactNode } from 'react'
import { Switch as SwitchPrimitive } from '@base-ui/react/switch'
import { cn } from '@/lib/utils'
import IconCopiar from '~icons/material-symbols/content-copy-rounded'
import IconCopiado from '~icons/material-symbols/check-rounded'
import { BotaoLinkPerfil } from './acoes'
import { FolhaModal } from './folha-modal'
// Componentes do Perfil (Figma ↳ Estudante › Perfil, nó 96862:6966):
//   CabecalhoPerfil = topo na cor principal (padding 20/16/16 abaixo da barra de status): avatar 120px, nome 22/28,
//                     e-mail 14/20 e "Matrículas" com os CartaoMatricula (Container_Curso_Matricula: preto 10%, raio 8,
//                     curso 12/16 Bold, matrícula 12/16 e copiar).
//   GrupoLinks      = grupo branco (raio 16, padding 12/16, espaço 16) de Button_Link_Profile com ícones #15161F.
//   InterruptorEduca= Switch M3 (52×32): desligado #E1E3E5 com contorno 2px #757687 e alça 16px; ligado na cor principal
//                     com alça branca 24px.
//   FolhaTexto      = Modal sheet termos de uso: alça e fechar, título 22/28 Bold e o texto 14/20 que rola.
//   CampoLeitura    = campo Fill somente leitura das telas Dados pessoais, Endereço e Polo EaD.

export function CartaoMatricula({ curso, matricula }: { curso: string; matricula: string }) {
  const [copiado, setCopiado] = useState(false)
  const copiar = () => { navigator.clipboard?.writeText(matricula).catch(() => undefined); setCopiado(true); setTimeout(() => setCopiado(false), 1500) }
  return <div className="flex min-w-0 flex-1 flex-col rounded-lg bg-black/10 p-2 text-white">
    <p className="truncate text-xs leading-4 font-bold tracking-[0.4px]">{curso}</p>
    <p className="flex h-5 items-center gap-1 text-xs leading-4 tracking-[0.4px]">{matricula}
      <button type="button" onClick={copiar} aria-label={copiado ? 'Matrícula copiada' : `Copiar matrícula ${matricula}`} className="relative grid size-5 place-items-center rounded-full before:absolute before:-inset-[5px] before:rounded-full active:before:bg-white/15">{copiado ? <IconCopiado className="size-[18px]" /> : <IconCopiar className="size-[18px]" />}</button>
    </p>
  </div>
}

export function CabecalhoPerfil({ nome, email, avatar, matriculas }: { nome: string; email: string; avatar: string; matriculas: { curso: string; numero: string }[] }) {
  return <header className="flex flex-col items-center gap-3 bg-[var(--edu-p-600)] px-4 pt-5 pb-4 text-white">
    <img src={avatar} alt={`Foto de ${nome}`} className="size-[120px] rounded-full object-cover" />
    <div className="flex w-full flex-col items-center">
      <h1 className="text-[22px] leading-7 !font-normal !text-white">{nome}</h1>
      <p className="text-sm leading-5 tracking-[0.25px]">{email}</p>
    </div>
    <div className="flex w-full flex-col gap-1">
      <p className="text-xs leading-4 tracking-[0.4px]">Matrículas </p>
      <div className="flex gap-2">{matriculas.map((m) => <CartaoMatricula key={m.numero} curso={m.curso} matricula={m.numero} />)}</div>
    </div>
  </header>
}

export function GrupoLinks({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-4 rounded-2xl bg-white px-4 py-3">{children}</div>
}
export type LinkPerfil = { id: string; rotulo: string; icone: ReactNode; onClick?: () => void }
export function LinksPerfil({ links }: { links: LinkPerfil[] }) {
  return <GrupoLinks>{links.map((l) => <BotaoLinkPerfil key={l.id} rotulo={l.rotulo} icone={l.icone} onClick={l.onClick} />)}</GrupoLinks>
}

export function InterruptorEduca({ ligado, onChange, rotulo }: { ligado: boolean; onChange: (v: boolean) => void; rotulo: string }) {
  return <SwitchPrimitive.Root checked={ligado} onCheckedChange={onChange} aria-label={rotulo}
    className={cn('relative inline-flex h-8 w-[52px] shrink-0 items-center rounded-full border-2 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]/40', ligado ? 'border-[var(--edu-p-600)] bg-[var(--edu-p-600)]' : 'border-[#757687] bg-[#E1E3E5]')}>
    <SwitchPrimitive.Thumb className={cn('block rounded-full transition-all', ligado ? 'ml-[22px] size-6 bg-white' : 'ml-1.5 size-4 bg-[#757687]')} />
  </SwitchPrimitive.Root>
}
/** Linha do Button_Link_Profile com o interruptor (ex.: Tema escuro). */
export function LinhaInterruptor({ rotulo, icone, ligado, onChange }: { rotulo: string; icone: ReactNode; ligado: boolean; onChange: (v: boolean) => void }) {
  return <div className="flex min-h-8 w-full items-center gap-3 p-0.5">
    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F2F4F6] [&_svg]:size-5">{icone}</span>
    <span className="min-w-0 flex-1 text-sm leading-5 text-[#15161F]">{rotulo}</span>
    <InterruptorEduca ligado={ligado} onChange={onChange} rotulo={rotulo} />
  </div>
}

export function FolhaTexto({ aberto, onFechar, titulo, paragrafos }: { aberto: boolean; onFechar: () => void; titulo: string; paragrafos: string[] }) {
  return <FolhaModal aberto={aberto} onFechar={onFechar} rotulo={titulo} className="h-[650px] max-h-[calc(100dvh-var(--safe-top,0px)-8px)]">
    <div className="flex flex-col gap-6 px-4 pt-12 pb-4">
      <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">{titulo}</h2>
      <div className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{paragrafos.map((p, i) => <p key={i}>{p}</p>)}</div>
    </div>
  </FolhaModal>
}

/** Text_Field_Search Type=Fill somente leitura (#F2F4F6, raio 8, padding 8/12): rótulo 12/16 e valor 16/24; sem rótulo,
 *  o valor quebra em várias linhas (ex.: nome do Polo EaD). */
export function CampoLeitura({ rotulo, valor }: { rotulo?: string; valor: string }) {
  return <div className="flex min-h-12 flex-col justify-center rounded-lg bg-[#F2F4F6] px-3 py-2 text-[#15161F]">
    {rotulo && <span className="text-xs leading-4 tracking-[0.4px]">{rotulo}</span>}
    <span className={cn('text-base leading-6 tracking-[0.5px]', rotulo && 'truncate')}>{valor}</span>
  </div>
}