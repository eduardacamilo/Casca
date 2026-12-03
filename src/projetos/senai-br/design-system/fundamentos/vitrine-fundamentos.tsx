// Vitrine de Fundamentos do SENAI BR Design System
// Inclui: Tipografia, Cores, Grids, Espaçamento, Elevação, Ícones, Logo SENAI, Gradientes Holográficos, Glassmorphism
import { Bloco } from '@/pages/vitrine-ui'
import { designSystemSenaiBr } from '../index'

// =============== TIPOGRAFIA ===============
export function VitrineTipografia() {
  return (
    <Bloco titulo="Tipografia" nota="Open Sans · Escala tipográfica do SENAI BR">
      <div className="space-y-4 rounded-xl bg-white p-6">
        <div className="mb-4 border-b pb-4">
          <p className="text-sm text-muted-foreground">Fonte: <strong>Open Sans</strong></p>
          <p className="text-xs text-muted-foreground mt-1">Pesos disponíveis: Regular (400), Medium (500), Semi-Bold (600), Bold (700)</p>
        </div>
        <div className="space-y-3">
          {designSystemSenaiBr.tipografia?.map(([nome, medidas]) => (
            <div key={nome} className="flex items-baseline gap-4 border-b border-neutral-100 pb-2 last:border-0">
              <span className="w-32 shrink-0 text-xs font-medium text-muted-foreground">{nome}</span>
              <span className="text-xs text-muted-foreground tabular-nums">{medidas}</span>
              <span className={`font-[var(--font-primary)] ${getNomeTamanho(nome)}`}>Design System SENAI BR</span>
            </div>
          ))}
        </div>
      </div>
    </Bloco>
  )
}

function getNomeTamanho(nome: string): string {
  const mapa: Record<string, string> = {
    'headline-4xl': 'text-6xl font-bold',
    'headline-xxxl': 'text-5xl font-bold',
    'headline-xxl': 'text-[34px] font-bold',
    'title-xl': 'text-2xl font-semibold',
    'title-l': 'text-xl font-semibold',
    'body-m': 'text-lg',
    'body-s': 'text-base',
    'body-xs': 'text-sm',
    'label-m': 'text-xs',
    'label-s': 'text-[10px]',
  }
  return mapa[nome] ?? 'text-base'
}

// =============== CORES ===============
export function VitrineCores() {
  return (
    <Bloco titulo="Paleta de Cores" nota="Escalas cromáticas do Design System SENAI BR">
      <div className="space-y-6 rounded-xl bg-white p-6">
        {designSystemSenaiBr.escalas?.map((escala) => (
          <div key={escala.nome}>
            <h4 className="mb-2 text-sm font-semibold">{escala.nome}</h4>
            <div className="flex flex-wrap gap-1">
              {escala.tons.map((cor, i) => (
                <div key={cor} className="group relative">
                  <div
                    className="h-12 w-12 rounded-lg border border-neutral-200 transition-transform hover:scale-110"
                    style={{ backgroundColor: cor }}
                    title={`${escala.nome} ${i * 100 || 50}: ${cor}`}
                  />
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                    {cor}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Bloco>
  )
}

// =============== GRIDS ===============
const grids = [
  ['Compact', '0–599', '4', '16', '16'],
  ['Medium', '600–839', '8', '16', '32'],
  ['Expanded', '840–1199', '12', '24', '24'],
  ['Large', '1200–1599', '12', '24', '200'],
  ['Extra-large', '1600+', '12', '24', 'centralizado'],
]

export function VitrineGrids() {
  return (
    <Bloco titulo="Grids de Layout" nota="Breakpoints e sistema de colunas responsivo">
      <div className="overflow-x-auto rounded-xl bg-white p-6">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-muted-foreground">
            <tr>
              <th className="py-2 pr-4">Classe</th>
              <th className="pr-4">Largura (px)</th>
              <th className="pr-4">Colunas</th>
              <th className="pr-4">Gutter</th>
              <th>Margem</th>
            </tr>
          </thead>
          <tbody>
            {grids.map(([c, l, n, g, m]) => (
              <tr key={c} className="border-t border-neutral-100">
                <td className="py-2 pr-4 font-medium">{c}</td>
                <td className="pr-4 tabular-nums">{l}</td>
                <td className="pr-4">{n}</td>
                <td className="pr-4">{g}</td>
                <td>{m}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-6 grid grid-cols-4 gap-4 rounded-lg bg-neutral-50 p-4">
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} className="h-16 rounded bg-[var(--primary)]/20" />
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Exemplo Compact (celular 360px): 4 colunas, gutter 16 e margem 16.
        </p>
      </div>
    </Bloco>
  )
}

// =============== ESPAÇAMENTO ===============
const espacamentos = [
  { nome: '4XS', valor: '2px' },
  { nome: 'XXXS', valor: '4px' },
  { nome: 'XXS', valor: '8px' },
  { nome: 'XS', valor: '12px' },
  { nome: 'S', valor: '16px' },
  { nome: 'M', valor: '24px' },
  { nome: 'L', valor: '32px' },
  { nome: 'XL', valor: '40px' },
  { nome: 'XXL', valor: '48px' },
  { nome: 'XXXL', valor: '64px' },
  { nome: '4XL', valor: '80px' },
]

export function VitrineEspacamento() {
  return (
    <Bloco titulo="Espaçamento" nota="Escala de espaçamento para padding e margin">
      <div className="rounded-xl bg-white p-6">
        <div className="space-y-2">
          {espacamentos.map(({ nome, valor }) => (
            <div key={nome} className="flex items-center gap-4">
              <span className="w-16 text-xs font-medium text-muted-foreground">{nome}</span>
              <span className="w-12 text-xs tabular-nums text-muted-foreground">{valor}</span>
              <div
                className="h-4 rounded bg-[var(--primary)]"
                style={{ width: valor }}
              />
            </div>
          ))}
        </div>
      </div>
    </Bloco>
  )
}

// =============== ELEVAÇÃO ===============
export function VitrineElevacao() {
  return (
    <Bloco titulo="Elevação (Sombras)" nota="Níveis de elevação para camadas de interface">
      <div className="flex flex-wrap gap-6 rounded-xl bg-neutral-100 p-8">
        {[
          { nome: 'Level 0', sombra: 'shadow-none', desc: 'Sem sombra' },
          { nome: 'Level 1', sombra: 'shadow-sm', desc: 'Sutil' },
          { nome: 'Level 2', sombra: 'shadow', desc: 'Padrão' },
          { nome: 'Level 3', sombra: 'shadow-md', desc: 'Cards elevados' },
          { nome: 'Level 4', sombra: 'shadow-lg', desc: 'Modais, dropdowns' },
          { nome: 'Level 5', sombra: 'shadow-xl', desc: 'Destaque máximo' },
        ].map(({ nome, sombra, desc }) => (
          <div
            key={nome}
            className={`flex h-24 w-32 flex-col items-center justify-center rounded-xl bg-white ${sombra}`}
          >
            <span className="text-sm font-semibold">{nome}</span>
            <span className="text-xs text-muted-foreground">{desc}</span>
          </div>
        ))}
      </div>
    </Bloco>
  )
}

// =============== RAIOS DE BORDA ===============
export function VitrineRaios() {
  return (
    <Bloco titulo="Raios de Borda" nota="Escala de border-radius do Design System">
      <div className="flex flex-wrap gap-4 rounded-xl bg-white p-6">
        {designSystemSenaiBr.raios?.map(({ rotulo, valor }) => (
          <div key={rotulo} className="text-center">
            <div
              className="mb-2 h-16 w-16 border-2 border-[var(--primary)] bg-[var(--primary)]/10"
              style={{ borderRadius: valor }}
            />
            <span className="block text-xs font-medium">{rotulo}</span>
            <span className="text-[10px] text-muted-foreground">{valor}</span>
          </div>
        ))}
      </div>
    </Bloco>
  )
}

// =============== LOGO SENAI ===============
export function VitrineLogoSenai() {
  return (
    <Bloco titulo="Logo SENAI" nota="Versões da marca para aplicações em fundos claros e escuros">
      <div className="space-y-4">
        {/* Fundo claro */}
        <div className="rounded-xl bg-white p-6">
          <p className="mb-4 text-xs font-medium text-muted-foreground">Fundo claro</p>
          <div className="flex flex-wrap items-center gap-8">
            <div className="text-center">
              <div className="flex h-20 w-40 items-center justify-center rounded-lg border border-neutral-200 bg-white p-4">
                <svg viewBox="0 0 120 40" className="h-10 w-auto">
                  <rect x="10" y="8" width="24" height="24" rx="2" fill="#E84910" />
                  <text x="45" y="26" fontFamily="Open Sans, sans-serif" fontSize="18" fontWeight="700" fill="#164194">SENAI</text>
                </svg>
              </div>
              <span className="mt-2 block text-xs text-muted-foreground">Principal</span>
            </div>
            <div className="text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-neutral-200 bg-white p-4">
                <svg viewBox="0 0 40 40" className="h-10 w-auto">
                  <rect x="4" y="4" width="32" height="32" rx="4" fill="#E84910" />
                </svg>
              </div>
              <span className="mt-2 block text-xs text-muted-foreground">Símbolo</span>
            </div>
          </div>
        </div>
        {/* Fundo escuro */}
        <div className="rounded-xl bg-[#164194] p-6">
          <p className="mb-4 text-xs font-medium text-white/70">Fundo escuro</p>
          <div className="flex flex-wrap items-center gap-8">
            <div className="text-center">
              <div className="flex h-20 w-40 items-center justify-center rounded-lg border border-white/20 bg-[#164194] p-4">
                <svg viewBox="0 0 120 40" className="h-10 w-auto">
                  <rect x="10" y="8" width="24" height="24" rx="2" fill="#E84910" />
                  <text x="45" y="26" fontFamily="Open Sans, sans-serif" fontSize="18" fontWeight="700" fill="#FFFFFF">SENAI</text>
                </svg>
              </div>
              <span className="mt-2 block text-xs text-white/70">Principal (invertido)</span>
            </div>
            <div className="text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-white/20 bg-[#164194] p-4">
                <svg viewBox="0 0 40 40" className="h-10 w-auto">
                  <rect x="4" y="4" width="32" height="32" rx="4" fill="#FFFFFF" />
                </svg>
              </div>
              <span className="mt-2 block text-xs text-white/70">Símbolo (branco)</span>
            </div>
          </div>
        </div>
      </div>
    </Bloco>
  )
}

// =============== ÍCONES ===============
export function VitrineIcones() {
  return (
    <Bloco titulo="Ícones" nota="Biblioteca de ícones do Design System (placeholder - adicione os ícones do Figma)">
      <div className="rounded-xl bg-white p-6">
        <p className="mb-4 text-sm text-muted-foreground">
          Os ícones devem ser exportados do Figma e adicionados em{' '}
          <code className="rounded bg-neutral-100 px-1 py-0.5 text-xs">src/projetos/senai-br/design-system/icones/</code>
        </p>
        <div className="grid grid-cols-8 gap-4 rounded-lg bg-neutral-50 p-4 sm:grid-cols-12">
          {/* Placeholders para demonstrar o layout */}
          {Array.from({ length: 24 }, (_, i) => (
            <div
              key={i}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-dashed border-neutral-300 text-neutral-400"
              title="Ícone placeholder"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </Bloco>
  )
}

// =============== GRADIENTES HOLOGRÁFICOS ===============
export function VitrineGradientesHolograficos() {
  return (
    <Bloco titulo="Gradientes Holográficos" nota="Gradientes especiais para elementos de destaque">
      <div className="space-y-4 rounded-xl bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              nome: 'Holographic Primary',
              gradient: 'linear-gradient(135deg, #E84910 0%, #F5631A 25%, #FBB076 50%, #F8833F 75%, #E84910 100%)',
            },
            {
              nome: 'Holographic Secondary',
              gradient: 'linear-gradient(135deg, #164194 0%, #1670FA 25%, #54B2FF 50%, #1670FA 75%, #164194 100%)',
            },
            {
              nome: 'Holographic Mixed',
              gradient: 'linear-gradient(135deg, #E84910 0%, #F5631A 33%, #164194 66%, #1670FA 100%)',
            },
            {
              nome: 'Holographic Light',
              gradient: 'linear-gradient(135deg, #FFF6ED 0%, #EEF7FF 50%, #FFF6ED 100%)',
            },
          ].map(({ nome, gradient }) => (
            <div key={nome} className="text-center">
              <div
                className="mb-2 h-24 rounded-xl"
                style={{ background: gradient }}
              />
              <span className="text-xs font-medium">{nome}</span>
            </div>
          ))}
        </div>
      </div>
    </Bloco>
  )
}

// =============== GLASSMORPHISM ===============
export function VitrineGlassmorphism() {
  return (
    <Bloco titulo="Glassmorphism" nota="Efeitos de vidro fosco para overlays e cards especiais">
      <div
        className="rounded-xl p-8"
        style={{
          background: 'linear-gradient(135deg, #E84910 0%, #164194 100%)',
        }}
      >
        <div className="flex flex-wrap gap-6">
          {[
            { nome: 'Glass Light', blur: 'blur-sm', bg: 'bg-white/20', border: 'border-white/30' },
            { nome: 'Glass Medium', blur: 'blur-md', bg: 'bg-white/30', border: 'border-white/40' },
            { nome: 'Glass Strong', blur: 'blur-lg', bg: 'bg-white/40', border: 'border-white/50' },
          ].map(({ nome, blur, bg, border }) => (
            <div
              key={nome}
              className={`flex h-32 w-40 flex-col items-center justify-center rounded-2xl border ${border} ${bg} p-4 backdrop-${blur}`}
              style={{ backdropFilter: blur.replace('blur-', 'blur(') + (blur === 'blur-sm' ? '4px)' : blur === 'blur-md' ? '12px)' : '16px)') }}
            >
              <span className="text-sm font-semibold text-white drop-shadow">{nome}</span>
              <span className="mt-1 text-xs text-white/80">{blur}</span>
            </div>
          ))}
        </div>
      </div>
    </Bloco>
  )
}
