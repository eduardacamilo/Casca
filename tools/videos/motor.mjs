import puppeteer from 'puppeteer-core'
import ffmpeg from 'ffmpeg-static'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, statSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = dirname(fileURLToPath(import.meta.url))
const NAVEGADOR = process.env.NAVEGADOR ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:5173/'
const VOZ = process.env.VOZ ?? 'pt-BR-FranciscaNeural'
const RITMO = process.env.RITMO ?? '-4%' // um pouco mais calma que o padrão: natural, nem lenta nem rápida
const PAUSA = 0.55 // respiro entre uma fala e a próxima (segundos)
const FPS = 24
const espera = (ms) => new Promise((r) => setTimeout(r, ms))

// ── Narração: um mp3 por fala, em cache pelo texto ──
function narrar(texto) {
  const pasta = join(aqui, '.cache'); mkdirSync(pasta, { recursive: true })
  const arq = join(pasta, createHash('sha1').update(`${VOZ}|${RITMO}|${texto}`).digest('hex').slice(0, 16) + '.mp3')
  if (!existsSync(arq)) execFileSync('python', ['-m', 'edge_tts', '--voice', VOZ, `--rate=${RITMO}`, '--text', texto, '--write-media', arq], { stdio: 'pipe' })
  return arq
}
function duracao(arq) {
  try { execFileSync(ffmpeg, ['-hide_banner', '-i', arq], { stdio: 'pipe' }) } catch (e) {
    const m = /Duration: (\d+):(\d+):(\d+\.\d+)/.exec(String(e.stderr)); return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3])
  }
}

// ── Cursor e destaques desenhados na página ──
const injetar = () => {
  const iniciar = () => {
    if (document.getElementById('__cur')) return
    const c = document.createElement('div'); c.id = '__cur'
    c.style.cssText = 'position:fixed;left:-50px;top:-50px;width:26px;height:26px;z-index:2147483647;pointer-events:none;transition:transform .08s;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))'
    c.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 2l7 19 3-8 8-3z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>'
    document.documentElement.appendChild(c)
    const e = document.createElement('style'); e.textContent = '@keyframes __pulso{0%,100%{box-shadow:0 0 0 0 rgba(245,158,11,.55)}50%{box-shadow:0 0 0 10px rgba(245,158,11,0)}}[data-destaque-video]{outline:3px solid #f59e0b !important;outline-offset:3px;border-radius:8px;animation:__pulso 1.2s infinite}'
    document.head.appendChild(e)
    document.addEventListener('mousemove', (ev) => { c.style.left = ev.clientX - 4 + 'px'; c.style.top = ev.clientY - 2 + 'px' }, true)
    document.addEventListener('mousedown', () => { c.style.transform = 'scale(.8)' }, true)
    document.addEventListener('mouseup', () => { c.style.transform = '' }, true)
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar()
}

// ── Gravação da tela ──
// O recorder do puppeteer arredonda o tempo entre quadros e deriva do relógio (a tela ficava de 3 s a 30 s atrasada em relação à fala).
// Aqui cada quadro do screencast é guardado com o instante em que foi pintado e a linha do tempo do vídeo é montada por esses instantes.
async function gravar(p, pasta) {
  rmSync(pasta, { recursive: true, force: true }); mkdirSync(pasta, { recursive: true })
  const cdp = await p.createCDPSession()
  const base = Date.now(); const quadros = []; let pend = null; let n = 0
  const gravarPend = () => { const arq = join(pasta, `q${String(n++).padStart(6, '0')}.jpg`); writeFileSync(arq, pend.buf); quadros.push({ slot: pend.slot, arq }) }
  cdp.on('Page.screencastFrame', (ev) => {
    cdp.send('Page.screencastFrameAck', { sessionId: ev.sessionId }).catch(() => {})
    const ms = (ev.metadata?.timestamp ? ev.metadata.timestamp * 1000 : Date.now()) - base
    const slot = Math.max(0, Math.floor(ms / (1000 / FPS)))
    if (pend && slot > pend.slot) gravarPend()
    pend = { slot, buf: Buffer.from(ev.data, 'base64') } // vários quadros no mesmo 1/24 s: fica o último
  })
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: 1280, maxHeight: 720, everyNthFrame: 1 })
  return {
    base,
    async stop() {
      await cdp.send('Page.stopScreencast').catch(() => {})
      if (pend) gravarPend()
      const fim = Math.ceil((Date.now() - base) / (1000 / FPS))
      const barra = (a) => a.split(String.fromCharCode(92)).join('/')
      const linhas = quadros.map((q, i) => `file '${barra(q.arq)}'` + String.fromCharCode(10) + `duration ${(((quadros[i + 1]?.slot ?? Math.max(fim, q.slot + 1)) - q.slot) / FPS).toFixed(4)}`)
      const lista = join(pasta, 'lista.txt')
      writeFileSync(lista, linhas.join(String.fromCharCode(10)) + String.fromCharCode(10) + `file '${barra(quadros.at(-1).arq)}'` + String.fromCharCode(10))
      return lista
    },
  }
}

// ── Contexto entregue a cada ação do roteiro ──
// alvo: seletor CSS (string) ou { sel, texto, n, dentro } — texto casa o início do texto ou do aria-label
function contexto(p) {
  const achar = async (alvo) => {
    const sel = typeof alvo === 'string' ? alvo : alvo.sel ?? '*'
    const texto = typeof alvo === 'string' ? undefined : alvo.texto
    const dentro = typeof alvo === 'string' ? undefined : alvo.dentro
    const n = typeof alvo === 'object' ? alvo.n ?? 0 : 0
    const h = await p.evaluateHandle((sel, texto, dentro, n) => {
      const raiz = dentro ? document.querySelector(dentro) ?? document : document
      const vis = [...raiz.querySelectorAll(sel)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 })
      const t = texto?.toLowerCase()
      const ok = t ? vis.filter((e) => (e.textContent ?? '').trim().toLowerCase().startsWith(t) || (e.getAttribute('aria-label') ?? '').toLowerCase().startsWith(t)) : vis
      return ok[n] ?? null
    }, sel, texto, dentro, n)
    const el = h.asElement()
    if (!el) throw new Error(`Elemento não encontrado: ${JSON.stringify(alvo)}`)
    return el
  }
  const c = {
    p, esperar: espera, achar,
    async mover(alvo, passos = 28) {
      const el = await achar(alvo)
      await el.evaluate((e) => e.scrollIntoView({ block: 'center', inline: 'center' })); await espera(250)
      const b = await el.boundingBox()
      await p.mouse.move(b.x + Math.min(b.width / 2, 120), b.y + b.height / 2, { steps: passos })
      return el
    },
    async clicar(alvo) { const el = await c.mover(alvo); await espera(250); await el.click(); await espera(500) },
    async destacar(alvo, ms = 1800) {
      const el = await achar(alvo)
      await el.evaluate((e) => { e.scrollIntoView({ block: 'center', inline: 'center' }); e.setAttribute('data-destaque-video', '1') })
      await espera(ms); await el.evaluate((e) => e.removeAttribute('data-destaque-video'))
    },
    async fixarDestaque(alvo) { const el = await achar(alvo); await el.evaluate((e) => { e.scrollIntoView({ block: 'center', inline: 'center' }); e.setAttribute('data-destaque-video', '1') }) },
    async limparDestaques() { await p.evaluate(() => document.querySelectorAll('[data-destaque-video]').forEach((e) => e.removeAttribute('data-destaque-video'))) },
    async digitar(alvo, texto) { const el = await c.mover(alvo); await el.click(); await p.keyboard.type(texto, { delay: 70 }); await espera(300) },
    async rolar(sel, topo) { await p.evaluate((s, t) => { const e = s ? document.querySelector(s) : document.scrollingElement; e?.scrollTo({ top: t, behavior: 'smooth' }) }, sel, topo); await espera(900) },
    async ir(rota, perfil) { await p.goto(`${BASE}?frame=1&perfil=${encodeURIComponent(perfil)}#${rota}`, { waitUntil: 'networkidle0' }); await espera(900) },
    async tecla(k) { await p.keyboard.press(k); await espera(500) },
  }
  return c
}

export async function gerar({ id, perfil, rota, passos, saida }) {
  const TESTE = !!process.env.TESTE // só executa as ações (sem voz nem gravação) para validar o roteiro
  const fala = TESTE ? [] : passos.map((s) => narrar(s.fala))
  const dur = TESTE ? passos.map(() => 0) : fala.map(duracao)
  const bruto = join(aqui, '.cache', `${id}-quadros`)
  const b = await puppeteer.launch({ executablePath: NAVEGADOR, headless: 'new', ignoreDefaultArgs: ['--hide-scrollbars'], defaultViewport: { width: 1280, height: 720 } })
  const p = await b.newPage()
  await p.evaluateOnNewDocument(injetar)
  const c = contexto(p)
  await c.ir(rota, perfil)
  await p.mouse.move(900, 500)
  const rec = TESTE ? { base: Date.now(), stop: async () => {} } : await gravar(p, bruto)
  const t0 = Date.now(); const inicios = []
  let lista
  try {
    for (let i = 0; i < passos.length; i++) {
      // `antes` (opcional): prepara a tela em silêncio, para a fala começar com o que ela cita já visível
      if (passos[i].antes) { try { await passos[i].antes(c) } catch (e) { if (!TESTE) throw e; console.log(`Passo ${i + 1} (antes) falhou: ${e.message.split(String.fromCharCode(10))[0]}`) } }
      inicios[i] = (Date.now() - t0) / 1000
      const fim = Date.now() + (dur[i] + PAUSA) * 1000
      if (passos[i].acao) { try { await passos[i].acao(c) } catch (e) { if (!TESTE) throw e; console.log(`Passo ${i + 1} falhou: ${e.message.split(String.fromCharCode(10))[0]}`) } }
      const gasto = (Date.now() - t0) / 1000 - inicios[i]
      if (process.env.TEMPOS) console.log(`passo ${i + 1}: início ${inicios[i].toFixed(1)}s · fala ${dur[i].toFixed(1)}s · ação ${gasto.toFixed(1)}s`)
      const resta = fim - Date.now(); if (resta > 0) await espera(resta)
    }
    await espera(900)
  } finally { lista = await rec.stop(); await b.close() }

  if (TESTE) { console.log(`${id}: roteiro executado (modo teste)`); return 0 }
  const entradas = ['-f', 'concat', '-safe', '0', '-i', lista]; const filtros = []
  fala.forEach((a, i) => { entradas.push('-i', a); const ms = Math.round(inicios[i] * 1000 + (t0 - rec.base)); filtros.push(`[${i + 1}:a]adelay=${ms}|${ms}[a${i}]`) })
  const mix = fala.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${fala.length}:normalize=0[a]`
  mkdirSync(dirname(saida), { recursive: true })
  execFileSync(ffmpeg, ['-loglevel', 'error', '-y', ...entradas, '-filter_complex', filtros.join(';') + ';' + mix, '-map', '0:v', '-map', '[a]',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '30', '-r', '24', '-pix_fmt', 'yuv420p', '-vf', 'scale=1280:720', '-c:a', 'aac', '-b:a', '112k', '-ac', '1', '-movflags', '+faststart', '-shortest', saida], { stdio: 'inherit' })
  rmSync(bruto, { recursive: true, force: true })
  const total = duracao(saida)
  console.log(`${id}: ${Math.floor(total / 60)}:${String(Math.round(total % 60)).padStart(2, '0')} · ${(statSync(saida).size / 1048576).toFixed(1)} MB → ${saida}`)
  return total
}
export const pastaPublica = resolve(aqui, '../../public/videos')
