// Vitrine de Componentes do SENAI BR Design System
// Inclui: Alert Box, Avatar, Badges, Button, Card, Modal, Table, etc.
// Adicione os componentes conforme forem sendo criados no Figma
import { Bloco } from '@/pages/vitrine-ui'

// =============== ALERT BOX ===============
export function VitrineAlertBox() {
  return (
    <Bloco titulo="Alert Box" nota="Caixas de alerta para feedback ao usuário">
      <div className="space-y-3 rounded-xl bg-white p-6">
        {/* Info */}
        <div className="flex items-start gap-3 rounded-lg border border-[#BAE0FF] bg-[#EEF7FF] p-4">
          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1670FA]">
            <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-[#164194]">Informação</p>
            <p className="text-sm text-[#164194]/80">Esta é uma mensagem informativa para o usuário.</p>
          </div>
        </div>

        {/* Success */}
        <div className="flex items-start gap-3 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] p-4">
          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#059669]">
            <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-[#065F46]">Sucesso</p>
            <p className="text-sm text-[#065F46]/80">A operação foi realizada com sucesso.</p>
          </div>
        </div>

        {/* Warning */}
        <div className="flex items-start gap-3 rounded-lg border border-[#FDD1AB] bg-[#FFF6ED] p-4">
          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E84910]">
            <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-[#BF340F]">Atenção</p>
            <p className="text-sm text-[#BF340F]/80">Revise as informações antes de continuar.</p>
          </div>
        </div>

        {/* Error */}
        <div className="flex items-start gap-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-4">
          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E31A1A]">
            <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-[#991B1B]">Erro</p>
            <p className="text-sm text-[#991B1B]/80">Não foi possível completar a operação.</p>
          </div>
        </div>
      </div>
    </Bloco>
  )
}

// =============== AVATAR ===============
export function VitrineAvatar() {
  return (
    <Bloco titulo="Avatar" nota="Componentes de avatar para perfis de usuário">
      <div className="rounded-xl bg-white p-6">
        <div className="flex flex-wrap items-end gap-6">
          {/* Tamanhos */}
          {[
            { size: 'h-8 w-8', label: 'XS (32px)' },
            { size: 'h-10 w-10', label: 'S (40px)' },
            { size: 'h-12 w-12', label: 'M (48px)' },
            { size: 'h-16 w-16', label: 'L (64px)' },
            { size: 'h-20 w-20', label: 'XL (80px)' },
          ].map(({ size, label }) => (
            <div key={label} className="text-center">
              <div className={`${size} rounded-full bg-[#164194] flex items-center justify-center text-white font-semibold`}>
                <span className={size === 'h-8 w-8' ? 'text-xs' : size === 'h-10 w-10' ? 'text-sm' : 'text-base'}>EC</span>
              </div>
              <span className="mt-2 block text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t pt-6">
          <p className="mb-3 text-xs font-medium text-muted-foreground">Variantes</p>
          <div className="flex flex-wrap items-center gap-4">
            {/* Com imagem */}
            <div className="text-center">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#E84910] to-[#164194]" />
              <span className="mt-2 block text-xs text-muted-foreground">Gradiente</span>
            </div>
            {/* Com borda */}
            <div className="text-center">
              <div className="h-12 w-12 rounded-full border-2 border-[#E84910] bg-[#164194] flex items-center justify-center text-white font-semibold">EC</div>
              <span className="mt-2 block text-xs text-muted-foreground">Com borda</span>
            </div>
            {/* Com indicador */}
            <div className="text-center">
              <div className="relative">
                <div className="h-12 w-12 rounded-full bg-[#164194] flex items-center justify-center text-white font-semibold">EC</div>
                <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#059669]" />
              </div>
              <span className="mt-2 block text-xs text-muted-foreground">Online</span>
            </div>
            {/* Quadrado */}
            <div className="text-center">
              <div className="h-12 w-12 rounded-lg bg-[#164194] flex items-center justify-center text-white font-semibold">EC</div>
              <span className="mt-2 block text-xs text-muted-foreground">Quadrado</span>
            </div>
          </div>
        </div>
      </div>
    </Bloco>
  )
}

// =============== BADGES ===============
export function VitrineBadges() {
  return (
    <Bloco titulo="Badges" nota="Etiquetas e indicadores de status">
      <div className="rounded-xl bg-white p-6">
        <div className="flex flex-wrap gap-3">
          {/* Status badges */}
          <span className="inline-flex items-center rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#059669]">
            Ativo
          </span>
          <span className="inline-flex items-center rounded-full bg-[#FEF2F2] px-3 py-1 text-xs font-medium text-[#E31A1A]">
            Inativo
          </span>
          <span className="inline-flex items-center rounded-full bg-[#FFF6ED] px-3 py-1 text-xs font-medium text-[#E84910]">
            Pendente
          </span>
          <span className="inline-flex items-center rounded-full bg-[#EEF7FF] px-3 py-1 text-xs font-medium text-[#164194]">
            Em análise
          </span>
          <span className="inline-flex items-center rounded-full bg-[#F5F5F5] px-3 py-1 text-xs font-medium text-[#6D7378]">
            Rascunho
          </span>
        </div>

        <div className="mt-6 border-t pt-6">
          <p className="mb-3 text-xs font-medium text-muted-foreground">Com ícone</p>
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#059669]">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Aprovado
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF2F2] px-3 py-1 text-xs font-medium text-[#E31A1A]">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Reprovado
            </span>
          </div>
        </div>

        <div className="mt-6 border-t pt-6">
          <p className="mb-3 text-xs font-medium text-muted-foreground">Contador (notification badge)</p>
          <div className="flex flex-wrap items-center gap-6">
            <div className="relative inline-flex">
              <button className="rounded-lg bg-[#F5F5F5] p-2">
                <svg className="h-5 w-5 text-[#6D7378]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#E84910] text-[10px] font-bold text-white">3</span>
            </div>
            <div className="relative inline-flex">
              <button className="rounded-lg bg-[#F5F5F5] p-2">
                <svg className="h-5 w-5 text-[#6D7378]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </button>
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#E84910] text-[10px] font-bold text-white">99+</span>
            </div>
          </div>
        </div>
      </div>
    </Bloco>
  )
}

// =============== BUTTONS ===============
export function VitrineBotoes() {
  return (
    <Bloco titulo="Buttons" nota="Botões e ações interativas">
      <div className="space-y-6 rounded-xl bg-white p-6">
        {/* Primary */}
        <div>
          <p className="mb-3 text-xs font-medium text-muted-foreground">Primary</p>
          <div className="flex flex-wrap items-center gap-3">
            <button className="rounded-lg bg-[#E84910] px-4 py-2 text-sm font-medium text-white hover:bg-[#BF340F]">
              Primário
            </button>
            <button className="rounded-lg bg-[#E84910] px-4 py-2 text-sm font-medium text-white opacity-50 cursor-not-allowed">
              Desabilitado
            </button>
            <button className="rounded-lg bg-[#E84910] px-3 py-1.5 text-xs font-medium text-white">
              Pequeno
            </button>
            <button className="rounded-lg bg-[#E84910] px-6 py-3 text-base font-medium text-white">
              Grande
            </button>
          </div>
        </div>

        {/* Secondary */}
        <div>
          <p className="mb-3 text-xs font-medium text-muted-foreground">Secondary</p>
          <div className="flex flex-wrap items-center gap-3">
            <button className="rounded-lg bg-[#164194] px-4 py-2 text-sm font-medium text-white hover:bg-[#122859]">
              Secundário
            </button>
            <button className="rounded-lg border border-[#164194] bg-transparent px-4 py-2 text-sm font-medium text-[#164194] hover:bg-[#164194]/5">
              Outline
            </button>
          </div>
        </div>

        {/* Ghost e Link */}
        <div>
          <p className="mb-3 text-xs font-medium text-muted-foreground">Ghost e Link</p>
          <div className="flex flex-wrap items-center gap-3">
            <button className="rounded-lg bg-transparent px-4 py-2 text-sm font-medium text-[#164194] hover:bg-[#164194]/5">
              Ghost
            </button>
            <button className="text-sm font-medium text-[#E84910] underline-offset-4 hover:underline">
              Link
            </button>
          </div>
        </div>

        {/* Destructive */}
        <div>
          <p className="mb-3 text-xs font-medium text-muted-foreground">Destrutivo</p>
          <div className="flex flex-wrap items-center gap-3">
            <button className="rounded-lg bg-[#E31A1A] px-4 py-2 text-sm font-medium text-white hover:bg-[#B91C1C]">
              Excluir
            </button>
            <button className="rounded-lg border border-[#E31A1A] bg-transparent px-4 py-2 text-sm font-medium text-[#E31A1A] hover:bg-[#E31A1A]/5">
              Cancelar
            </button>
          </div>
        </div>

        {/* Com ícone */}
        <div>
          <p className="mb-3 text-xs font-medium text-muted-foreground">Com ícone</p>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 rounded-lg bg-[#E84910] px-4 py-2 text-sm font-medium text-white">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Adicionar
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg border border-[#E4E8E9] bg-white px-4 py-2 text-sm font-medium text-[#22272A]">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </button>
            <button className="rounded-lg border border-[#E4E8E9] bg-white p-2">
              <svg className="h-5 w-5 text-[#6D7378]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </Bloco>
  )
}

// =============== CARDS ===============
export function VitrineCards() {
  return (
    <Bloco titulo="Cards" nota="Containers para agrupamento de conteúdo">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Card básico */}
        <div className="rounded-xl border border-[#E4E8E9] bg-white p-6">
          <h3 className="text-lg font-semibold text-[#22272A]">Card Básico</h3>
          <p className="mt-2 text-sm text-[#6D7378]">
            Um card simples com título e descrição para agrupar informações relacionadas.
          </p>
        </div>

        {/* Card com header */}
        <div className="overflow-hidden rounded-xl border border-[#E4E8E9] bg-white">
          <div className="border-b border-[#E4E8E9] bg-[#F5F5F5] px-6 py-4">
            <h3 className="font-semibold text-[#22272A]">Card com Header</h3>
          </div>
          <div className="p-6">
            <p className="text-sm text-[#6D7378]">
              Conteúdo do card com área de cabeçalho destacada.
            </p>
          </div>
        </div>

        {/* Card com ação */}
        <div className="overflow-hidden rounded-xl border border-[#E4E8E9] bg-white">
          <div className="p-6">
            <h3 className="font-semibold text-[#22272A]">Card com Ação</h3>
            <p className="mt-2 text-sm text-[#6D7378]">
              Card com botão de ação no footer.
            </p>
          </div>
          <div className="border-t border-[#E4E8E9] bg-[#F5F5F5] px-6 py-3">
            <button className="text-sm font-medium text-[#E84910] hover:underline">
              Ver detalhes →
            </button>
          </div>
        </div>

        {/* Card elevado */}
        <div className="rounded-xl bg-white p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-[#22272A]">Card Elevado</h3>
          <p className="mt-2 text-sm text-[#6D7378]">
            Card com sombra para maior destaque visual.
          </p>
        </div>

        {/* Card colorido */}
        <div className="rounded-xl bg-gradient-to-br from-[#E84910] to-[#BF340F] p-6 text-white">
          <h3 className="text-lg font-semibold">Card Destaque</h3>
          <p className="mt-2 text-sm text-white/80">
            Card com fundo colorido para chamadas importantes.
          </p>
        </div>

        {/* Card com imagem */}
        <div className="overflow-hidden rounded-xl border border-[#E4E8E9] bg-white">
          <div className="h-32 bg-gradient-to-br from-[#164194] to-[#1670FA]" />
          <div className="p-4">
            <h3 className="font-semibold text-[#22272A]">Card com Imagem</h3>
            <p className="mt-1 text-sm text-[#6D7378]">Descrição breve</p>
          </div>
        </div>
      </div>
    </Bloco>
  )
}

// =============== MODAL ===============
export function VitrineModal() {
  return (
    <Bloco titulo="Modal" nota="Janelas modais para ações e confirmações">
      <div className="space-y-6">
        {/* Modal preview */}
        <div className="relative rounded-xl bg-[#22272A]/50 p-8">
          <div className="mx-auto max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold text-[#22272A]">Título do Modal</h3>
              <button className="rounded-lg p-1 hover:bg-[#F5F5F5]">
                <svg className="h-5 w-5 text-[#6D7378]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="mt-3 text-sm text-[#6D7378]">
              Este é o conteúdo do modal. Use para confirmações, formulários ou informações importantes.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button className="rounded-lg border border-[#E4E8E9] bg-white px-4 py-2 text-sm font-medium text-[#22272A]">
                Cancelar
              </button>
              <button className="rounded-lg bg-[#E84910] px-4 py-2 text-sm font-medium text-white">
                Confirmar
              </button>
            </div>
          </div>
        </div>

        {/* Modal de confirmação */}
        <div className="relative rounded-xl bg-[#22272A]/50 p-8">
          <div className="mx-auto max-w-sm rounded-xl bg-white p-6 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FEF2F2]">
              <svg className="h-6 w-6 text-[#E31A1A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-[#22272A]">Excluir item?</h3>
            <p className="mt-2 text-sm text-[#6D7378]">
              Esta ação não pode ser desfeita. O item será removido permanentemente.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button className="rounded-lg border border-[#E4E8E9] bg-white px-4 py-2 text-sm font-medium text-[#22272A]">
                Cancelar
              </button>
              <button className="rounded-lg bg-[#E31A1A] px-4 py-2 text-sm font-medium text-white">
                Excluir
              </button>
            </div>
          </div>
        </div>
      </div>
    </Bloco>
  )
}

// =============== TABLE ===============
export function VitrineTable() {
  return (
    <Bloco titulo="Table" nota="Tabelas para exibição de dados">
      <div className="overflow-hidden rounded-xl border border-[#E4E8E9] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#E4E8E9] bg-[#F5F5F5]">
            <tr>
              <th className="px-4 py-3 font-medium text-[#6D7378]">Nome</th>
              <th className="px-4 py-3 font-medium text-[#6D7378]">Email</th>
              <th className="px-4 py-3 font-medium text-[#6D7378]">Status</th>
              <th className="px-4 py-3 font-medium text-[#6D7378]">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E8E9]">
            {[
              { nome: 'Ana Silva', email: 'ana.silva@email.com', status: 'Ativo' },
              { nome: 'Carlos Santos', email: 'carlos.santos@email.com', status: 'Pendente' },
              { nome: 'Maria Oliveira', email: 'maria.oliveira@email.com', status: 'Inativo' },
            ].map((row) => (
              <tr key={row.email} className="hover:bg-[#F5F5F5]/50">
                <td className="px-4 py-3 font-medium text-[#22272A]">{row.nome}</td>
                <td className="px-4 py-3 text-[#6D7378]">{row.email}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                    row.status === 'Ativo' ? 'bg-[#ECFDF5] text-[#059669]' :
                    row.status === 'Pendente' ? 'bg-[#FFF6ED] text-[#E84910]' :
                    'bg-[#F5F5F5] text-[#6D7378]'
                  }`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button className="text-[#E84910] hover:underline">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Bloco>
  )
}

// =============== INPUTS ===============
export function VitrineInputs() {
  return (
    <Bloco titulo="Inputs" nota="Campos de entrada de dados">
      <div className="space-y-6 rounded-xl bg-white p-6">
        {/* Text input */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#22272A]">Label do campo</label>
          <input
            type="text"
            placeholder="Placeholder"
            className="w-full rounded-lg border border-[#E4E8E9] bg-white px-4 py-2.5 text-sm text-[#22272A] placeholder:text-[#B0B5B9] focus:border-[#E84910] focus:outline-none focus:ring-2 focus:ring-[#E84910]/20"
          />
          <p className="mt-1.5 text-xs text-[#6D7378]">Texto de ajuda opcional</p>
        </div>

        {/* Com erro */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#22272A]">Campo com erro</label>
          <input
            type="text"
            defaultValue="Valor inválido"
            className="w-full rounded-lg border border-[#E31A1A] bg-white px-4 py-2.5 text-sm text-[#22272A] focus:outline-none focus:ring-2 focus:ring-[#E31A1A]/20"
          />
          <p className="mt-1.5 text-xs text-[#E31A1A]">Este campo é obrigatório</p>
        </div>

        {/* Desabilitado */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#B0B5B9]">Campo desabilitado</label>
          <input
            type="text"
            disabled
            placeholder="Não editável"
            className="w-full rounded-lg border border-[#E4E8E9] bg-[#F5F5F5] px-4 py-2.5 text-sm text-[#B0B5B9] cursor-not-allowed"
          />
        </div>

        {/* Textarea */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#22272A]">Textarea</label>
          <textarea
            rows={3}
            placeholder="Digite sua mensagem..."
            className="w-full rounded-lg border border-[#E4E8E9] bg-white px-4 py-2.5 text-sm text-[#22272A] placeholder:text-[#B0B5B9] focus:border-[#E84910] focus:outline-none focus:ring-2 focus:ring-[#E84910]/20"
          />
        </div>

        {/* Select */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#22272A]">Select</label>
          <select className="w-full rounded-lg border border-[#E4E8E9] bg-white px-4 py-2.5 text-sm text-[#22272A] focus:border-[#E84910] focus:outline-none focus:ring-2 focus:ring-[#E84910]/20">
            <option>Selecione uma opção</option>
            <option>Opção 1</option>
            <option>Opção 2</option>
            <option>Opção 3</option>
          </select>
        </div>
      </div>
    </Bloco>
  )
}

// =============== CHECKBOX E RADIO ===============
export function VitrineCheckboxRadio() {
  return (
    <Bloco titulo="Checkbox e Radio" nota="Controles de seleção">
      <div className="rounded-xl bg-white p-6">
        <div className="grid gap-8 sm:grid-cols-2">
          {/* Checkboxes */}
          <div>
            <p className="mb-4 text-sm font-medium text-[#22272A]">Checkbox</p>
            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-[#E4E8E9] text-[#E84910] focus:ring-[#E84910]/20" />
                <span className="text-sm text-[#22272A]">Opção selecionada</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="h-5 w-5 rounded border-[#E4E8E9] text-[#E84910] focus:ring-[#E84910]/20" />
                <span className="text-sm text-[#22272A]">Opção não selecionada</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" disabled className="h-5 w-5 rounded border-[#E4E8E9] text-[#B0B5B9]" />
                <span className="text-sm text-[#B0B5B9]">Opção desabilitada</span>
              </label>
            </div>
          </div>

          {/* Radio buttons */}
          <div>
            <p className="mb-4 text-sm font-medium text-[#22272A]">Radio</p>
            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input type="radio" name="radio-demo" defaultChecked className="h-5 w-5 border-[#E4E8E9] text-[#E84910] focus:ring-[#E84910]/20" />
                <span className="text-sm text-[#22272A]">Opção A</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="radio" name="radio-demo" className="h-5 w-5 border-[#E4E8E9] text-[#E84910] focus:ring-[#E84910]/20" />
                <span className="text-sm text-[#22272A]">Opção B</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="radio" name="radio-demo" disabled className="h-5 w-5 border-[#E4E8E9] text-[#B0B5B9]" />
                <span className="text-sm text-[#B0B5B9]">Opção desabilitada</span>
              </label>
            </div>
          </div>
        </div>

        {/* Toggle */}
        <div className="mt-8 border-t pt-6">
          <p className="mb-4 text-sm font-medium text-[#22272A]">Toggle Switch</p>
          <div className="flex items-center gap-6">
            <label className="flex cursor-pointer items-center gap-3">
              <div className="relative">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <div className="h-6 w-11 rounded-full bg-[#E4E8E9] peer-checked:bg-[#E84910]" />
                <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
              </div>
              <span className="text-sm text-[#22272A]">Ativado</span>
            </label>
            <label className="flex cursor-pointer items-center gap-3">
              <div className="relative">
                <input type="checkbox" className="peer sr-only" />
                <div className="h-6 w-11 rounded-full bg-[#E4E8E9] peer-checked:bg-[#E84910]" />
                <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
              </div>
              <span className="text-sm text-[#22272A]">Desativado</span>
            </label>
          </div>
        </div>
      </div>
    </Bloco>
  )
}
