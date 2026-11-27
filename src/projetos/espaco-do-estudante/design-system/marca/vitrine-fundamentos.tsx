import { Bloco, copiar } from '@/pages/vitrine-ui'
import { Imagem, Marca, nomesMarcas } from './marca'

// Seções da vitrine: marcas, imagens e grids de layout do EducaUI (Figma Foundations). Registradas em src/projetos/vitrines.ts.
const comVariantes = ['senai', 'sesi', 'sesi-senai'] as const

export function VitrineMarca() {
  return <div className="space-y-6">
    <Bloco titulo="Marca (Brand)" nota="SENAI, SESI e SESI SENAI em cor, branco e preto; logos do produto. Clique para copiar.">
      <div className="grid gap-3 sm:grid-cols-3">
        {comVariantes.map((nome) => (['cor', 'preto', 'branco'] as const).map((cor) => <button key={`${nome}-${cor}`} type="button" onClick={() => copiar(`<Marca nome="${nome}" cor="${cor}" />`)} className={`grid h-20 place-items-center rounded-xl ${cor === 'branco' ? 'bg-[var(--edu-p-700)]' : 'bg-white'} hover:ring-2 hover:ring-[#98A4FF]`}><Marca nome={nome} cor={cor} altura={28} /></button>))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {nomesMarcas.filter((n) => !(comVariantes as readonly string[]).includes(n)).map((nome) => <button key={nome} type="button" onClick={() => copiar(`<Marca nome="${nome}" />`)} className="grid h-28 place-items-center rounded-xl bg-white p-3 hover:ring-2 hover:ring-[#98A4FF]"><Marca nome={nome} altura={48} className="max-w-full object-contain" /></button>)}
      </div>
    </Bloco>
    <Bloco titulo="Imagem (Image_Size)" nota="sm 52, md 76 (quadrado raio 8 ou círculo), grande 196x126">
      <div className="flex flex-wrap items-end gap-4 rounded-xl bg-white p-4">
        <Imagem alt="" tamanho="sm" /><Imagem alt="" tamanho="sm" circulo /><Imagem alt="" /><Imagem alt="" circulo /><Imagem alt="" tamanho="grande" />
      </div>
    </Bloco>
  </div>
}

const grids = [
  ['Compact', '0–599', '4', '16', '16'],
  ['Medium', '600–839', '8', '16', '32'],
  ['Expanded', '840–1199', '12', '24', '24'],
  ['Large', '1200–1599', '12', '24', '200'],
  ['Extra-large', '1600+', '12', '24', 'centralizado'],
]
export function VitrineGrids() {
  return <Bloco titulo="Grids de layout (Layout breakpoints)" nota="colunas, espaço entre colunas (gutter) e margem por classe de janela">
    <div className="overflow-x-auto rounded-xl bg-white p-4 text-[#15161F]">
      <table className="w-full text-left text-sm"><thead className="text-xs text-[#444655]"><tr><th className="py-2 pr-4">Classe</th><th className="pr-4">Largura (px)</th><th className="pr-4">Colunas</th><th className="pr-4">Gutter</th><th>Margem</th></tr></thead>
        <tbody>{grids.map(([c, l, n, g, m]) => <tr key={c} className="border-t border-[#E1E7F8]"><td className="py-2 pr-4 font-medium">{c}</td><td className="pr-4 tabular-nums">{l}</td><td className="pr-4">{n}</td><td className="pr-4">{g}</td><td>{m}</td></tr>)}</tbody>
      </table>
      <div className="mt-4 grid grid-cols-4 gap-4 rounded-lg bg-[#F8FAFC] p-4">{Array.from({ length: 4 }, (_, i) => <span key={i} className="h-16 rounded bg-[color-mix(in_srgb,var(--edu-p-600)_12%,transparent)]" />)}</div>
      <p className="mt-2 text-xs text-[#444655]">Exemplo Compact (celular 360px): 4 colunas, gutter 16 e margem 16.</p>
    </div>
  </Bloco>
}
