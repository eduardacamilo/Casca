// Tela inicial do SENAI BR Design System
// Substitui o "Bem-vindo ao ProtoShell" quando o projeto SENAI BR está ativo
import { PageHeader } from '@/components/wf/page-header'

export default function InicioSenaiBr() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#164194] to-[#122859]">
      <PageHeader title="SENAI BR Design System" tituloOculto />
      
      {/* Hero Section */}
      <div className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="mb-8 inline-flex items-center gap-3">
          <svg viewBox="0 0 48 48" className="h-16 w-16">
            <rect x="4" y="4" width="40" height="40" rx="6" fill="#E84910" />
            <text x="24" y="32" textAnchor="middle" fontFamily="Open Sans, sans-serif" fontSize="18" fontWeight="700" fill="#FFFFFF">DS</text>
          </svg>
        </div>
        
        <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
          SENAI BR Design System
        </h1>
        
        <p className="mb-8 text-lg text-white/80">
          Sistema de design institucional SENAI Brasil.
          Acesse a vitrine no menu <strong>Design System</strong> para explorar os componentes.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/componentes#tipografia-senai-br"
            className="inline-flex items-center gap-2 rounded-lg bg-[#E84910] px-6 py-3 font-medium text-white transition-colors hover:bg-[#BF340F]"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
            Ver Design System
          </a>
        </div>
      </div>

      {/* Features Grid */}
      <div className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Fundamentos */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E84910]/20">
              <svg className="h-6 w-6 text-[#E84910]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-white">Fundamentos</h3>
            <p className="text-sm text-white/70">
              Tipografia, cores, grids, espaçamento, elevação, ícones, logo e efeitos visuais.
            </p>
          </div>

          {/* Componentes */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E84910]/20">
              <svg className="h-6 w-6 text-[#E84910]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-white">Componentes</h3>
            <p className="text-sm text-white/70">
              Alertas, avatares, badges, botões, cards, modais, tabelas e formulários.
            </p>
          </div>

          {/* Tokens */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E84910]/20">
              <svg className="h-6 w-6 text-[#E84910]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-white">Tokens CSS</h3>
            <p className="text-sm text-white/70">
              Variáveis CSS extraídas do Figma para consistência entre design e código.
            </p>
          </div>
        </div>
      </div>

      {/* Color Preview */}
      <div className="border-t border-white/10 bg-black/20 py-12">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-6 text-center text-xl font-semibold text-white">Paleta de Cores</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {/* Primary */}
            {['#FFF6ED', '#FEEAD6', '#FDD1AB', '#FBB076', '#F8833F', '#F5631A', '#E84910', '#BF340F', '#982B14', '#7A2614'].map((cor) => (
              <div
                key={cor}
                className="h-10 w-10 rounded-lg shadow-lg transition-transform hover:scale-110"
                style={{ backgroundColor: cor }}
                title={cor}
              />
            ))}
            {/* Secondary */}
            {['#EEF7FF', '#D8EDFF', '#BAE0FF', '#8BCFFF', '#54B2FF', '#2D90FF', '#1670FA', '#0F59E6', '#1348BA', '#164194'].map((cor) => (
              <div
                key={cor}
                className="h-10 w-10 rounded-lg shadow-lg transition-transform hover:scale-110"
                style={{ backgroundColor: cor }}
                title={cor}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
