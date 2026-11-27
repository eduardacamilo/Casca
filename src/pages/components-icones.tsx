import { useState } from 'react'
import * as Icones from '@/components/icons'
import { Bloco, Ladrilho, grade, normaliza } from './vitrine-ui'

// Seção "Ícones" da vitrine: Material Symbols usados pela casca e pelos protótipos (src/components/icons.ts).
// Ícones próprios de um projeto entram como seção do próprio projeto (src/projetos/vitrines.ts).

// Nomes terminados em "Icon" são apelidos usados pelos componentes shadcn (CheckIcon = Check); ficam fora da lista.
const materiais = (Object.entries(Icones) as [string, Icones.Icone][])
  .filter(([nome, icone]) => (typeof icone === 'function' || typeof icone === 'object') && !nome.endsWith('Icon'))

export function SecaoIcones() {
  const [busca, setBusca] = useState('')
  const termo = normaliza(busca.trim())
  const visiveis = materiais.filter(([nome]) => !termo || normaliza(nome).includes(termo))
  return <div className="space-y-6">
    <div className="flex flex-wrap items-center gap-3">
      <p className="mr-auto max-w-2xl text-xs leading-relaxed text-[#aab6bb]"><strong className="text-[#eef2f3]">Material Symbols</strong> ("No fill" por padrão, "Filled" para estado ativo), importados de <code>@/components/icons</code> ou direto de <code>~icons/material-symbols/&lt;nome&gt;</code>. Clique para copiar.</p>
      <input type="search" value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Buscar ícone" aria-label="Buscar ícone" className="h-9 w-56 rounded-lg border border-white/20 bg-transparent px-3 text-sm text-[#eef2f3] outline-none focus-visible:ring-2 focus-visible:ring-white/40" />
    </div>
    <Bloco titulo={`Material Symbols usados no protótipo · ${visiveis.length}`} nota="Nome no código → glifo Material equivalente. Mais de 2.500 glifos em fonts.google.com/icons.">
      <div className={grade}>
        {visiveis.map(([nome, Icon]) => <Ladrilho key={nome} rotulo={nome} codigo={`import { ${nome} } from '@/components/icons'`}><Icon className="size-6" /></Ladrilho>)}
      </div>
    </Bloco>
  </div>
}
