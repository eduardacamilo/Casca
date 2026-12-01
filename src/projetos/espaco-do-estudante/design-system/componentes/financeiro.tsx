import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import IconCopiar from '~icons/material-symbols/content-copy-rounded'
import IconCopiado from '~icons/material-symbols/check-rounded'
import IconInfo from '~icons/material-symbols/info-rounded'
import IconQr from '~icons/material-symbols/qr-code-rounded'
import IconBaixar from '~icons/material-symbols/download-rounded'
import IconVer from '~icons/material-symbols/visibility-rounded'
import IconMarcado from '~icons/material-symbols/check-small-rounded'
import IconTraco from '~icons/material-symbols/remove-rounded'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { BotaoContorno, Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
import { FabFechar } from './acoes'
import { FolhaModal } from './folha-modal'
// Componentes do Financeiro (Figma ↳ Estudante › Financeiro - NOVO, nó 96862:44806):
//   CaixaSelecao     = Checkboxes 18px (raio 2, contorno 2px #8B8B97; marcado/parcial na cor principal), área de toque 40px.
//   ResumoCobrancas  = "Resumo": barra de 8px (Pagos #27862C, Vencido #D41F1F, A vencer #BB6401) e legenda 12/16 #8B8B97.
//   AvisoInfo        = Alert_Action informativo (#D6EDFF, info #107CD1): título 12/16 Bold e texto 12/16.
//   CartaoCobranca   = Card_Payment_Finance: seleção, situação (Tag sm), parcela (Tag Neutral Primary), linha digitável
//                      com copiar, (i) com a dica do curso, vencimento, valor 14/20 Medium; abaixo da divisória
//                      "Pagamento via:" e as ações (botões 50×30 com contorno: cartão vinculado, QR-code, boleto).
//   DicaCurso        = Tooltip (#0D2ACF, raio 8, seta embaixo): texto 14/20 branco.
//   DialogoQrCode    = Modal - pagar com qr code (45015); FolhaCartaoVinculado = Modal sheet - Cartão vinculado (45106)
//                      com LinhaCartao (apelido, bandeira Mastercard e final do cartão).

export function CaixaSelecao({ marcado, parcial, onChange, rotulo }: { marcado: boolean; parcial?: boolean; onChange: (v: boolean) => void; rotulo: string }) {
  const ligado = marcado || parcial
  return <span className="relative grid size-[18px] shrink-0 place-items-center">
    <input type="checkbox" aria-label={rotulo} checked={marcado} ref={(el) => { if (el) el.indeterminate = !!parcial && !marcado }} onChange={(e) => onChange(e.target.checked)} className="peer absolute -inset-[11px] z-10 cursor-pointer opacity-0" />
    <span aria-hidden className="absolute -inset-[11px] rounded-full peer-active:bg-[#15161F]/10 peer-focus-visible:bg-[#15161F]/10" />
    <span aria-hidden className={cn('grid size-[18px] place-items-center rounded-[2px]', ligado ? 'bg-[var(--edu-p-600)] text-white' : 'border-2 border-[#8B8B97]')}>{marcado ? <IconMarcado className="size-6" /> : parcial ? <IconTraco className="size-4" /> : null}</span>
  </span>
}

export const coresCobranca = { pagos: '#27862C', vencido: '#D41F1F', aVencer: '#BB6401' } as const
export function ResumoCobrancas({ pagos, vencidos, aVencer }: { pagos: number; vencidos: number; aVencer: number }) {
  const total = pagos + vencidos + aVencer || 1
  const dd = (n: number) => String(n).padStart(2, '0') // Figma: "10 Pagos", "03 Vencido", "02 A vencer"
  const itens = [{ n: pagos, rotulo: 'Pagos', cor: coresCobranca.pagos, num: dd(pagos) }, { n: vencidos, rotulo: 'Vencido', cor: coresCobranca.vencido, num: dd(vencidos) }, { n: aVencer, rotulo: 'A vencer', cor: coresCobranca.aVencer, num: dd(aVencer) }]
  return <section className="flex flex-col gap-3 rounded-xl bg-white px-4 py-2">
    <h2 className="text-sm leading-5 !font-normal tracking-[0.25px] !text-[#15161F]">Resumo</h2>
    <div className="flex h-2 overflow-hidden rounded-full" role="img" aria-label={`${pagos} pagos, ${vencidos} vencidos, ${aVencer} a vencer`}>{itens.map((i) => <span key={i.rotulo} style={{ width: `${(i.n / total) * 100}%`, background: i.cor }} />)}</div>
    <div className="flex items-center justify-between gap-3 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{itens.map((i) => <span key={i.rotulo} className="flex items-center gap-1"><span aria-hidden className="size-2 rounded-full" style={{ background: i.cor }} />{i.num} {i.rotulo}</span>)}</div>
  </section>
}

export function AvisoInfo({ titulo, texto }: { titulo: string; texto?: string }) {
  return <div role="note" className="flex gap-3 rounded-lg bg-[#D6EDFF] px-3 py-2">
    <IconInfo className="size-6 shrink-0 text-[#107CD1]" aria-hidden />
    <div className="flex min-w-0 flex-1 flex-col gap-1 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><p className="font-bold">{titulo}</p>{texto && <p>{texto}</p>}</div>
  </div>
}

/** Dica (Tooltip) que abre acima do botão ao tocar; fecha tocando fora. */
export function DicaCurso({ texto, children }: { texto: string; children: (abrir: () => void, aberta: boolean) => ReactNode }) {
  const [aberta, setAberta] = useState(false)
  const caixa = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!aberta) return
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberta(false) }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberta])
  return <span ref={caixa} className="relative inline-flex">
    {children(() => setAberta((v) => !v), aberta)}
    {aberta && <span role="tooltip" className="absolute bottom-full left-[-8px] z-30 mb-1 flex w-[296px] flex-col items-start drop-shadow-[0_4px_6px_rgb(0_0_0/0.15)]">
      <span className="w-full rounded-lg bg-[#0D2ACF] p-3 text-sm leading-5 tracking-[0.25px] text-white">{texto}</span>
      <span aria-hidden className="ml-[17px] -mt-[6px] size-3 rotate-45 rounded-[1px] bg-[#0D2ACF]" />
    </span>}
  </span>
}

export type SituacaoCobranca = 'A vencer' | 'Aguardando' | 'Vencida' | 'Pago' | 'Cancelado'
export const esquemaCobranca: Record<SituacaoCobranca, EsquemaEtiqueta> = { 'A vencer': 'aviso', Aguardando: 'marca', Vencida: 'perigo', Pago: 'positivo', Cancelado: 'neutro' }
export type AcaoCobranca = 'cartao' | 'qrcode' | 'boleto'
export type Cobranca = { id: string; situacao: SituacaoCobranca; parcela: string; linha: string; vencimento: string; prazo?: string; valor: string; via: string; curso: string; acoes: AcaoCobranca[] }
const iconeAcao = { cartao: IconVer, qrcode: IconQr, boleto: IconBaixar }
const rotuloAcao = { cartao: 'Ver cartão vinculado', qrcode: 'Pagar com QR-code', boleto: 'Ver boleto' }

export function CartaoCobranca({ cobranca: c, selecionada, onSelecionar, onAcao, onVerValor }: { cobranca: Cobranca; selecionada: boolean; onSelecionar: (v: boolean) => void; onAcao?: (acao: AcaoCobranca) => void; onVerValor?: () => void }) {
  const [copiado, setCopiado] = useState(false)
  const copiar = () => { navigator.clipboard?.writeText(c.linha).catch(() => undefined); setCopiado(true); setTimeout(() => setCopiado(false), 1500) }
  return <article className="flex flex-col rounded-xl bg-white">
    <div className="flex flex-col gap-3 border-b border-[#E1E7F8] p-3">
      <div className="flex h-5 items-center justify-between gap-3">
        <CaixaSelecao marcado={selecionada} onChange={onSelecionar} rotulo={`Selecionar cobrança de ${c.vencimento}`} />
        <span className="flex items-center gap-2"><Etiqueta esquema={esquemaCobranca[c.situacao]}>{c.situacao}</Etiqueta><span className="inline-flex h-5 items-center rounded-full bg-[#EDEFF1] px-2 py-0.5 text-xs leading-4 font-medium tracking-[0.5px] text-[#15161F]">{c.parcela}</span></span>
      </div>
      <div className="flex items-center gap-2 rounded-lg bg-[#F2F4F6] p-2">
        <span className="min-w-0 flex-1 truncate text-xs leading-4 tracking-[0.4px] text-[#15161F]">{c.linha}</span>
        <button type="button" onClick={copiar} aria-label={copiado ? 'Código copiado' : 'Copiar código'} title={copiado ? 'Copiado' : 'Copiar'} className="relative grid size-5 shrink-0 place-items-center rounded-full text-[#8B8B97] before:absolute before:-inset-[5px] before:rounded-full active:before:bg-[#15161F]/10">
          {copiado ? <IconCopiado className="size-[18px] text-[#27862C]" /> : <IconCopiar className="size-[18px]" />}
        </button>
      </div>
      <div className="flex h-[30px] items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1 text-xs leading-4 tracking-[0.4px] text-[#15161F]">
          <DicaCurso texto={c.curso}>{(abrir, aberta) => <button type="button" onClick={abrir} aria-expanded={aberta} aria-label="Curso da cobrança" className="grid size-[30px] shrink-0 place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] active:bg-[#F2F4F6]"><IconInfo className="size-[18px]" /></button>}</DicaCurso>
          <span>Venc.:</span><span>{c.vencimento}</span>{c.prazo && <><span aria-hidden>•</span><span>{c.prazo}</span></>}
        </span>
        <button type="button" onClick={onVerValor} className="shrink-0 text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F]">{c.valor}</button>
      </div>
    </div>
    <div className="flex items-center justify-between gap-2 px-3 pt-2 pb-3">
      <span className="flex flex-col gap-1 text-xs leading-4"><span className="tracking-[0.4px] text-[#444655]">Pagamento via:</span><span className="font-medium tracking-[0.5px] text-[#15161F]">{c.via}</span></span>
      <span className="flex gap-2">{c.acoes.map((a) => { const Icone = iconeAcao[a]; return <button key={a} type="button" aria-label={rotuloAcao[a]} title={rotuloAcao[a]} onClick={() => onAcao?.(a)} className="grid h-[30px] w-[50px] place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-800)] active:bg-[#F2F4F6]"><Icone className="size-[18px]" /></button> })}</span>
    </div>
  </article>
}

/** Modal - pagar com qr code (45015): diálogo centrado 328px, raio 18, QR com contorno, instrução, copiar e compartilhar. */
export function DialogoQrCode({ aberto, onFechar, imagem, codigo }: { aberto: boolean; onFechar: () => void; imagem: string; codigo: string }) {
  const caixa = useRef<HTMLDivElement>(null)
  const [copiado, setCopiado] = useState(false)
  const copiar = () => { navigator.clipboard?.writeText(codigo).catch(() => undefined); setCopiado(true); setTimeout(() => setCopiado(false), 1500) }
  const compartilhar = () => { if (navigator.share) navigator.share({ title: 'Código de pagamento', text: codigo }).catch(() => undefined); else copiar() }
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="dialogo-qr-overlay" className="fixed inset-0 z-50 bg-black/50 duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="dialogo-qr"
        className="fixed top-1/2 left-1/2 z-50 flex w-[328px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-6 rounded-[18px] bg-white p-6 text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
        <FabFechar className="absolute top-0 right-0.5" onClick={onFechar} />
        <DialogPrimitive.Title className="w-full px-6 text-center text-[22px] leading-7 !font-bold !text-[#15161F]">Pagar com QR-code</DialogPrimitive.Title>
        <div className="grid size-[246px] place-items-center rounded-xl border border-[#E1E7F8] bg-white p-6"><img src={imagem} alt="QR-Code para pagamento" className="size-[198px]" /></div>
        <p className="text-center text-sm leading-5 tracking-[0.25px]">Aponte a câmera do seu celular para o QR-Code a cima para efetuar o pagamento direto pelo aplicativo do seu banco.</p>
        <div className="flex w-full flex-col gap-2">
          <BotaoContorno className="w-full" icone={copiado ? <IconCopiado aria-hidden /> : <IconCopiar aria-hidden />} onClick={copiar}>{copiado ? 'Código copiado' : 'Copiar código de barras'}</BotaoContorno>
          <BotaoContorno className="w-full" onClick={compartilhar}>Compartilhar</BotaoContorno>
        </div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

/** Bandeira Mastercard (Payment method / Mastercard): 34×26, raio 4, contorno #EAECF0. */
export function BandeiraMastercard() {
  return <span aria-label="Mastercard" role="img" className="grid h-[26px] w-[34px] shrink-0 place-items-center rounded border border-[#EAECF0] bg-white">
    <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden><circle cx="6" cy="6" r="6" fill="#EB001B" /><circle cx="14" cy="6" r="6" fill="#F79E1B" /><path d="M10 1.53a6 6 0 0 1 0 8.94 6 6 0 0 1 0-8.94Z" fill="#FF5F00" /></svg>
  </span>
}
export type CartaoPagamento = { apelido: string; final: string }
/** Linha do cartão (header-container #1932D4/5, raio 8): apelido 12/16, bandeira e "**** **** final" 16/24. */
export function LinhaCartao({ cartao }: { cartao: CartaoPagamento }) {
  return <div className="flex items-center justify-between gap-2 rounded-lg bg-[#1932D4]/5 px-3 py-2">
    <span className="min-w-0 flex-1 truncate text-xs leading-4 tracking-[0.4px] text-[#15161F]">{cartao.apelido}</span>
    <span className="flex items-center gap-3.5"><BandeiraMastercard /><span className="flex gap-2 text-base leading-6 tracking-[0.5px]"><span className="text-[#15161F]">****</span><span className="text-[#15161F]">****</span><span className="text-[#444655]">{cartao.final}</span></span></span>
  </div>
}
/** Modal sheet - Cartão vinculado (45106): vencimento, parcela e o cartão da cobrança. */
export function FolhaCartaoVinculado({ aberto, onFechar, vencimento, parcela, cartao }: { aberto: boolean; onFechar: () => void; vencimento: string; parcela: string; cartao: CartaoPagamento }) {
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Cartão vinculado" divisoria className="rounded-t-2xl">
    <div className="flex flex-col gap-4 p-4 pb-6">
      <dl className="flex flex-col gap-2 text-xs leading-4">
        <div className="flex items-center justify-between gap-1.5"><dt className="tracking-[0.4px] text-[#444655]">Vencimento:</dt><dd className="font-medium tracking-[0.5px] text-[#15161F]">{vencimento}</dd></div>
        <div className="flex items-center justify-between gap-1.5"><dt className="tracking-[0.4px] text-[#444655]">Parcela:</dt><dd className="font-medium tracking-[0.5px] text-[#15161F]">{parcela}</dd></div>
      </dl>
      <LinhaCartao cartao={cartao} />
    </div>
  </FolhaModal>
}