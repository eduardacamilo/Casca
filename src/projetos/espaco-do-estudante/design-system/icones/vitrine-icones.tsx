import { useState } from 'react'
import { Bloco, Ladrilho, copiar, grade, normaliza } from '@/pages/vitrine-ui'
import { Emoji, IconeAgenda, IconeCirculo, IconeDestaque, IconeEduca, IconeLanding } from './icone-educa'
import { categoriasAgenda, type CategoriaAgenda } from './agenda-categorias'
import { emojisEduca, gruposIcones, iconesEduca, type GrupoIcone } from './catalogo'
import IconBrightness1 from '~icons/material-symbols/brightness-1'
import IconFolder from '~icons/material-symbols/folder'
import IconImage from '~icons/material-symbols/image'
import IconMovie from '~icons/material-symbols/movie-outline'
import IconDescription from '~icons/material-symbols/description'

// Seção da vitrine com os ícones próprios do EducaUI (Figma, página Ícones) e os componentes de ícone com fundo.
// Registrada em src/projetos/vitrines.ts; só aparece com o Espaço do Estudante ativo.
const importar = "import { … } from '@/projetos/espaco-do-estudante/design-system/icones/icone-educa'"

export function VitrineIconesEducaUI() {
  const [busca, setBusca] = useState('')
  const termo = normaliza(busca.trim())
  const casa = (texto: string) => !termo || normaliza(texto).includes(termo)
  const grupos = (Object.keys(gruposIcones) as GrupoIcone[]).filter((grupo) => grupo !== 'emojis')
  const categorias = Object.keys(categoriasAgenda) as CategoriaAgenda[]
  return <div className="space-y-8">
    <div className="flex flex-wrap items-center gap-3">
      <p className="mr-auto max-w-2xl text-xs leading-relaxed text-[#aab6bb]">Ícones desenhados no Figma EducaUI. Uso: <code>&lt;IconeEduca nome="…" /&gt;</code>, <code>&lt;Emoji nome="…" /&gt;</code> e os componentes abaixo (<code>{importar}</code>). Clique para copiar.</p>
      <input type="search" value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Buscar ícone" aria-label="Buscar ícone próprio" className="h-9 w-56 rounded-lg border border-white/20 bg-transparent px-3 text-sm text-[#eef2f3] outline-none focus-visible:ring-2 focus-visible:ring-white/40" />
    </div>

    {grupos.map((grupo) => {
      const itens = iconesEduca.filter((item) => item.grupo === grupo && casa(`${item.nome} ${item.figma}`))
      if (!itens.length) return null
      return <Bloco key={grupo} titulo={`${gruposIcones[grupo]} · ${itens.length}`} nota={itens[0].monocromatico ? 'Monocromáticos: usam a cor do texto (currentColor).' : 'Cores originais do Figma.'}>
        <div className={grade}>
          {itens.map((item) => <Ladrilho key={item.nome} rotulo={item.figma} codigo={`<IconeEduca nome="${item.nome}" />`}><IconeEduca nome={item.nome} tamanho={grupo === 'arquivos' || grupo === 'tarefas' ? 40 : 24} /></Ladrilho>)}
        </div>
      </Bloco>
    })}

    {emojisEduca.some((item) => casa(`${item.nome} ${item.figma}`)) && <Bloco titulo="Emojis" nota="16px no Figma; mostrados em 32px.">
      <div className={grade}>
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
              <td className="py-1.5 pr-4 font-medium whitespace-nowrap">{categoriasAgenda[categoria].rotulo}</td>
              {(['nenhum', 'claro', 'escuro'] as const).map((fundo) => <td key={fundo} className="px-3 py-1.5"><span className="flex items-center gap-3">{(['xs', 'sm', 'md', 'lg'] as const).map((tamanho) => <button key={tamanho} type="button" title={`fundo="${fundo}" tamanho="${tamanho}"`} onClick={() => copiar(`<IconeAgenda categoria="${categoria}" tamanho="${tamanho}" fundo="${fundo}" />`)} className="inline-flex"><IconeAgenda categoria={categoria} tamanho={tamanho} fundo={fundo} /></button>)}</span></td>)}
            </tr>)}
          </tbody></table>
        </div>
      </Bloco>
    </>}
  </div>
}
