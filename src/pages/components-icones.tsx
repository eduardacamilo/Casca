import { useMemo, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import * as Icones from '@/components/icons'
import { Emoji, IconeAgenda, IconeCirculo, IconeDestaque, IconeEduca, IconeLanding } from '@/components/wf/icone-educa'
import { categoriasAgenda, type CategoriaAgenda } from '@/components/wf/agenda-categorias'
import { emojisEduca, gruposIcones, iconesEduca, type GrupoIcone } from '@/components/wf/icones-educa-catalogo'
import IconBrightness1 from '~icons/material-symbols/brightness-1'
import IconFolder from '~icons/material-symbols/folder'
import IconImage from '~icons/material-symbols/image'
import IconMovie from '~icons/material-symbols/movie-outline'
import IconDescription from '~icons/material-symbols/description'

// Seção "Ícones" da vitrine do Design System: Material Symbols usados no protótipo, ícones próprios do EducaUI
// (Figma, página Ícones) e os componentes de ícone com fundo. Clique num ícone para copiar o código.

const normaliza = (valor: string) => valor.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR')
const copiar = (texto: string) => { void navigator.clipboard?.writeText(texto).then(() => toast.success('Copiado', { description: texto })) }
// Nomes terminados em "Icon" são apelidos usados pelos componentes shadcn (CheckIcon = Check); ficam fora da lista.
const materiais = (Object.entries(Icones) as [string, Icones.Icone][])
  .filter(([nome, icone]) => (typeof icone === 'function' || typeof icone === 'object') && !nome.endsWith('Icon'))

function Bloco({ titulo, nota, children }: { titulo: string; nota?: string; children: ReactNode }) {
  return <div className="space-y-3">
    <div><h4 className="text-sm font-semibold text-[#eef2f3]">{titulo}</h4>{nota && <p className="mt-0.5 text-xs text-[#aab6bb]">{nota}</p>}</div>
    {children}
  </div>
}
function Ladrilho({ rotulo, codigo, children }: { rotulo: string; codigo: string; children: ReactNode }) {
  return <button type="button" title={`Copiar: ${codigo}`} onClick={() => copiar(codigo)} className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl bg-white p-2 text-[#15161F] transition-transform hover:ring-2 hover:ring-[#98A4FF] active:scale-95">
    <span className="flex min-h-10 items-center justify-center">{children}</span>
    <span className="w-full truncate text-center text-[10px] text-[#444655]">{rotulo}</span>
  </button>
}

export function SecaoIcones() {
  const [busca, setBusca] = useState('')
  const termo = normaliza(busca.trim())
  const casa = (texto: string) => !termo || normaliza(texto).includes(termo)
  const materiaisVisiveis = useMemo(() => materiais.filter(([nome]) => casa(nome)), [termo]) // eslint-disable-line react-hooks/exhaustive-deps
  const grupos = (Object.keys(gruposIcones) as GrupoIcone[]).filter((grupo) => grupo !== 'emojis')
  const categorias = Object.keys(categoriasAgenda) as CategoriaAgenda[]
  return <div className="space-y-8">
    <div className="flex flex-wrap items-center gap-3">
      <p className="mr-auto max-w-2xl text-xs leading-relaxed text-[#aab6bb]">Fonte: Figma EducaUI, página Ícones. Interface: <strong className="text-[#eef2f3]">Material Symbols</strong> ("No fill" por padrão, "Filled" para estado ativo), importados de <code>@/components/icons</code> ou direto de <code>~icons/material-symbols/&lt;nome&gt;</code>. Ícones próprios: <code>&lt;IconeEduca nome="…" /&gt;</code>. Clique para copiar.</p>
      <input type="search" value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Buscar ícone" aria-label="Buscar ícone" className="h-9 w-56 rounded-lg border border-white/20 bg-transparent px-3 text-sm text-[#eef2f3] outline-none focus-visible:ring-2 focus-visible:ring-white/40" />
    </div>

    <Bloco titulo={`Material Symbols usados no protótipo · ${materiaisVisiveis.length}`} nota="Nome no código → glifo Material equivalente. Mais de 2.500 glifos em fonts.google.com/icons.">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
        {materiaisVisiveis.map(([nome, Icon]) => <Ladrilho key={nome} rotulo={nome} codigo={`import { ${nome} } from '@/components/icons'`}><Icon className="size-6" /></Ladrilho>)}
      </div>
    </Bloco>

    {grupos.map((grupo) => {
      const itens = iconesEduca.filter((item) => item.grupo === grupo && casa(`${item.nome} ${item.figma}`))
      if (!itens.length) return null
      return <Bloco key={grupo} titulo={`${gruposIcones[grupo]} · ${itens.length}`} nota={itens[0].monocromatico ? 'Monocromáticos: usam a cor do texto (currentColor).' : 'Cores originais do Figma.'}>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
          {itens.map((item) => <Ladrilho key={item.nome} rotulo={item.figma} codigo={`<IconeEduca nome="${item.nome}" />`}><IconeEduca nome={item.nome} tamanho={grupo === 'arquivos' || grupo === 'tarefas' ? 40 : 24} /></Ladrilho>)}
        </div>
      </Bloco>
    })}

    {emojisEduca.some((item) => casa(`${item.nome} ${item.figma}`)) && <Bloco titulo="Emojis" nota="16px no Figma; mostrados em 32px.">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
        {emojisEduca.filter((item) => casa(`${item.nome} ${item.figma}`)).map((item) => <Ladrilho key={item.nome} rotulo={item.figma} codigo={`<Emoji nome="${item.nome}" />`}><Emoji nome={item.nome} tamanho={32} /></Ladrilho>)}
      </div>
    </Bloco>}

    {!termo && <>
      <Bloco titulo="Icon_Circle" nota="<IconeCirculo icone={…} estilo tamanho /> · estilos brand, neutro, secundario · tamanhos xs 20, sm 24, md 32">
        <div className="flex flex-wrap items-center gap-4 rounded-xl bg-white p-4">
          {(['secundario', 'neutro', 'brand'] as const).flatMap((estilo) => (['xs', 'sm', 'md'] as const).map((tamanho) => <button key={`${estilo}-${tamanho}`} type="button" title={`estilo="${estilo}" tamanho="${tamanho}"`} onClick={() => copiar(`<IconeCirculo icone={Icone} estilo="${estilo}" tamanho="${tamanho}" />`)}><IconeCirculo icone={IconBrightness1} estilo={estilo} tamanho={tamanho} /></button>))}
        </div>
      </Bloco>
      <Bloco titulo="Icon_Highlight" nota="<IconeDestaque icone={…} hierarquia tamanho /> · primaria, secundaria, neutra e branca (fundo escuro) · sm 30, md 40">
        <div className="flex flex-wrap items-center gap-4 rounded-xl bg-[#9A9BAD] p-4">
          {(['primaria', 'secundaria', 'neutra', 'branca'] as const).flatMap((hierarquia) => (['md', 'sm'] as const).map((tamanho) => <button key={`${hierarquia}-${tamanho}`} type="button" title={`hierarquia="${hierarquia}" tamanho="${tamanho}"`} onClick={() => copiar(`<IconeDestaque icone={Icone} hierarquia="${hierarquia}" tamanho="${tamanho}" />`)}><IconeDestaque icone={IconFolder} hierarquia={hierarquia} tamanho={tamanho} /></button>))}
        </div>
      </Bloco>
      <Bloco titulo="Landing_Icon" nota="<IconeLanding icone={…} tipo tamanho /> · padrao, imagem, video, documento · sm 24, bg 32, lg 48">
        <div className="grid w-fit grid-cols-3 items-center gap-4 rounded-xl bg-white p-4">
          {([['padrao', IconBrightness1], ['imagem', IconImage], ['video', IconMovie], ['documento', IconDescription]] as const).flatMap(([tipo, Icon]) => (['sm', 'bg', 'lg'] as const).map((tamanho) => <button key={`${tipo}-${tamanho}`} type="button" title={`tipo="${tipo}" tamanho="${tamanho}"`} onClick={() => copiar(`<IconeLanding icone={Icone} tipo="${tipo}" tamanho="${tamanho}" />`)}><IconeLanding icone={Icon} tipo={tipo} tamanho={tamanho} /></button>))}
        </div>
      </Bloco>
      <Bloco titulo="Agenda Digital" nota='<IconeAgenda categoria tamanho fundo /> · fundo "nenhum" (glifo 12/16/20/24), "claro" e "escuro" (círculo 20/32/40/52)'>
        <div className="overflow-x-auto rounded-xl bg-white p-4 text-[#15161F]">
          <table className="text-xs"><tbody>
            {categorias.map((categoria) => <tr key={categoria}>
              <td className="pr-4 py-1.5 font-medium whitespace-nowrap">{categoriasAgenda[categoria].rotulo}</td>
              {(['nenhum', 'claro', 'escuro'] as const).map((fundo) => <td key={fundo} className="px-3 py-1.5"><span className="flex items-center gap-3">{(['xs', 'sm', 'md', 'lg'] as const).map((tamanho) => <button key={tamanho} type="button" title={`fundo="${fundo}" tamanho="${tamanho}"`} onClick={() => copiar(`<IconeAgenda categoria="${categoria}" tamanho="${tamanho}" fundo="${fundo}" />`)} className="inline-flex"><IconeAgenda categoria={categoria} tamanho={tamanho} fundo={fundo} /></button>)}</span></td>)}
            </tr>)}
          </tbody></table>
        </div>
      </Bloco>
    </>}
  </div>
}
