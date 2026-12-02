import logoBruto from '../ilustracoes/img/quadro-horarios/logo-sesi-senai.svg?raw'
import type { AulaQuadro, CorAula } from './quadro-horarios'
// A4 do Quadro de horários para imprimir (Figma ↳ Quadro de horários: semanal 97567:95992 e mensal 97567:96147): folha
// paisagem de 842x595 com o logo SESI SENAI, "Quadro de Horários - {nome}", o curso, a unidade e o período, e a grade da
// semana (Domingo a Sábado, 06:00 às 21:00, dias sem aula em #F2F4F6) ou do mês (até 3 eventos por dia e "+n eventos").
// É montada com os dados do quadro e devolvida como imagem SVG (data URL) para o visualizador e o download.
const cores: Record<CorAula, string> = { amarelo: '#DDB71D', vermelho: '#F1757C', roxo: '#A93A8D', azul: '#8993E1' }
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const z = (n: number) => String(n).padStart(2, '0')
const fmt = (d: Date) => `${z(d.getDate())}/${z(d.getMonth() + 1)}/${d.getFullYear()}`
const minutos = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5))
const nomes = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']
const logo = (x: number, y: number) => logoBruto.replace('<svg ', `<svg x="${x}" y="${y}" `)
export type DadosA4 = { tipo: 'semanal' | 'mensal'; nome: string; curso: string; unidade: string; referencia: Date; aulasDoDia: (diaSemana: number) => AulaQuadro[] }
function cabecalho(d: DadosA4, inicio: Date, fim: Date) {
  return `${logo(18, 17)}
<text x="824" y="25" text-anchor="end" font-size="11" fill="#444655">${esc(d.unidade)}</text>
<text x="18" y="68" font-size="12" font-weight="500" fill="#15161F">Quadro de Horários - ${esc(d.nome)}</text>
<text x="18" y="84" font-size="11" fill="#15161F">${esc(d.curso)}</text>
<text x="824" y="66" text-anchor="end" font-size="11" fill="#444655">Período: ${fmt(inicio)} a ${fmt(fim)}</text>`
}
function semanal(d: DadosA4) {
  const dom = new Date(d.referencia.getFullYear(), d.referencia.getMonth(), d.referencia.getDate() - d.referencia.getDay())
  const sab = new Date(dom.getFullYear(), dom.getMonth(), dom.getDate() + 6)
  const x0 = 18, larg = 806, topo = 102, cab = 35, lin = 29, horas = 16
  const col = [100, 121, 121, 121, 121, 121, 101]
  const xs = col.reduce<number[]>((a, _c, i) => [...a, i === 0 ? x0 : a[i - 1] + col[i - 1]], [])
  let s = cabecalho(d, dom, sab)
  s += `<rect x="${x0}" y="${topo}" width="${larg}" height="${cab + lin * horas}" rx="6" fill="#fff" stroke="#E1E7F8"/><rect x="${x0}" y="${topo}" width="${larg}" height="${cab}" rx="6" fill="#E1E7F8"/>`
  for (let i = 0; i < 7; i++) {
    const dia = new Date(dom.getFullYear(), dom.getMonth(), dom.getDate() + i)
    const vazio = d.aulasDoDia(i).length === 0
    if (vazio) s += `<rect x="${xs[i]}" y="${topo + cab}" width="${col[i]}" height="${lin * horas}" fill="#F2F4F6"/>`
    s += `<line x1="${xs[i]}" y1="${topo}" x2="${xs[i]}" y2="${topo + cab + lin * horas}" stroke="#E1E7F8"/>`
    s += `<text x="${xs[i] + col[i] / 2}" y="${topo + 15}" text-anchor="middle" font-size="10" font-weight="500" fill="#15161F">${nomes[i]}</text><text x="${xs[i] + col[i] / 2}" y="${topo + 28}" text-anchor="middle" font-size="9" fill="#8B8B97">${z(dia.getDate())}/${z(dia.getMonth() + 1)}</text>`
  }
  for (let h = 0; h <= horas; h++) s += `<line x1="${x0}" y1="${topo + cab + h * lin}" x2="${x0 + larg}" y2="${topo + cab + h * lin}" stroke="#E1E7F8"/>`
  for (let i = 0; i < 7; i++) {
    for (const a of d.aulasDoDia(i)) {
      const ini = minutos(a.inicio), fim = minutos(a.fim)
      const y = topo + cab + ((ini - 360) / 60) * lin + 2
      const alt = Math.max(((fim - ini) / 60) * lin - 4, 26)
      const w = col[i] - 4
      const id = `c${i}-${a.id}`
      s += `<clipPath id="${id}"><rect x="${xs[i] + 2}" y="${y}" width="${w}" height="${alt}" rx="4"/></clipPath><g clip-path="url(#${id})"><rect x="${xs[i] + 2}" y="${y}" width="${w}" height="${alt}" rx="4" fill="#F8FAFC" stroke="#C9D1F2"/><rect x="${xs[i] + 2}" y="${y}" width="3" height="${alt}" fill="${cores[a.cor]}"/>`
      s += `<text x="${xs[i] + 10}" y="${y + 10}" font-size="7.5" font-weight="700" fill="#15161F">${esc(a.titulo.replace(/^UC: (\[Tutoria\] )?/, ''))}</text><text x="${xs[i] + 10}" y="${y + 20}" font-size="7" fill="#8B8B97"><tspan font-weight="700">${a.inicio} - ${a.fim}</tspan> ${esc(a.local.replace('Local: ', ''))}</text></g>`
    }
  }
  return s
}
function mensal(d: DadosA4) {
  const ano = d.referencia.getFullYear(), mes = d.referencia.getMonth()
  const primeiro = new Date(ano, mes, 1), ultimo = new Date(ano, mes + 1, 0)
  const x0 = 18, larg = 806, topo = 102, cab = 22
  const inicio = new Date(ano, mes, 1 - primeiro.getDay())
  const semanas = Math.ceil((primeiro.getDay() + ultimo.getDate()) / 7)
  const lin = Math.min(96, (570 - topo - cab) / semanas)
  const cw = larg / 7
  let s = cabecalho(d, primeiro, ultimo)
  s += `<rect x="${x0}" y="${topo}" width="${larg}" height="${cab + lin * semanas}" fill="#fff" stroke="#E1E7F8"/><rect x="${x0}" y="${topo}" width="${larg}" height="${cab}" fill="#E1E7F8"/>`
  for (let i = 0; i < 7; i++) s += `<text x="${x0 + cw * i + cw / 2}" y="${topo + 15}" text-anchor="middle" font-size="10" font-weight="500" fill="#15161F">${nomes[i]}</text>`
  for (let w = 0; w < semanas; w++) {
    for (let i = 0; i < 7; i++) {
      const dia = new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate() + w * 7 + i)
      const x = x0 + cw * i, y = topo + cab + lin * w
      const doMes = dia.getMonth() === mes
      const aulas = doMes ? d.aulasDoDia(i) : []
      if (!doMes || aulas.length === 0) s += `<rect x="${x}" y="${y}" width="${cw}" height="${lin}" fill="${doMes ? '#F2F4F6' : '#fff'}"/>`
      s += `<rect x="${x}" y="${y}" width="${cw}" height="${lin}" fill="none" stroke="#E1E7F8"/><text x="${x + cw - 4}" y="${y + 12}" text-anchor="end" font-size="10" fill="${doMes ? '#15161F' : '#B4B8C6'}">${dia.getDate()}</text>`
      aulas.slice(0, 3).forEach((a, k) => {
        const ey = y + 17 + k * 18
        const id = `m${w}-${i}-${k}`
        s += `<clipPath id="${id}"><rect x="${x + 4}" y="${ey}" width="${cw - 8}" height="15" rx="4"/></clipPath><g clip-path="url(#${id})"><rect x="${x + 4}" y="${ey}" width="${cw - 8}" height="15" rx="4" fill="#F8FAFC" stroke="#C9D1F2"/><rect x="${x + 4}" y="${ey}" width="3" height="15" fill="${cores[a.cor]}"/><text x="${x + 11}" y="${ey + 10.5}" font-size="7.5" fill="#8B8B97">${a.inicio} <tspan font-weight="700" fill="#15161F">${esc(a.titulo.replace(/^UC: (\[Tutoria\] )?/, ''))}</tspan></text></g>`
      })
      if (aulas.length > 3) s += `<text x="${x + cw - 6}" y="${y + 17 + 3 * 18 + 8}" text-anchor="end" font-size="7.5" fill="#8B8B97">+${aulas.length - 3} eventos</text>`
    }
  }
  return s
}
export function montarA4(d: DadosA4) {
  const corpo = d.tipo === 'semanal' ? semanal(d) : mensal(d)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="842" height="595" viewBox="0 0 842 595" font-family="Roboto, Arial, sans-serif"><rect width="842" height="595" fill="#fff"/>${corpo}</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
