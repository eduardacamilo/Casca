export type Requirement = {
  id: string
  title: string
  description: string
  section: string
  line: number
  needsValidation: boolean
}

const normalize = (value: string) => value
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

const plain = (value: string) => value
  .replace(/\*\*/g, '')
  .replace(/(?<!\*)\*(?!\*)/g, '')
  .replace(/`/g, '')
  .replace(/\s+/g, ' ')
  .trim()

// As seções anteriores a "Pendências" registram as regras atuais; o percurso é histórico.
export function parseRequirements(source: string): Requirement[] {
  const lines = source.split(/\r?\n/)
  const result: Requirement[] = []
  let section = ''
  let current: { line: number; text: string; section: string } | null = null
  const flush = () => {
    if (!current) return
    const content = plain(current.text)
    const first = current.text.match(/^\*\*([^*]+)\*\*/)?.[1]
    const title = first || content.split(/[.:;]/)[0].slice(0, 90)
    const slug = normalize(`${current.section}-${title}`).slice(0, 100)
    const duplicate = result.filter((item) => item.id === slug || item.id.startsWith(`${slug}-`)).length
    result.push({
      id: duplicate ? `${slug}-${duplicate + 1}` : slug,
      title: plain(title),
      description: content,
      section: current.section,
      line: current.line,
      needsValidation: /hip[oó]tese|a confirmar|a definir|pend[êe]ncia|provis[oó]ri/i.test(content),
    })
    current = null
  }
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index]
    const heading = line.match(/^#{2,3} (.+)/)
    if (heading) {
      flush()
      if (/^Pendências|^Percurso/.test(heading[1])) break
      section = heading[1]
      continue
    }
    if (section === 'Fluxos (na ordem em que acontecem no sistema)' || !section) continue
    if (line.startsWith('- ')) {
      flush()
      current = { line: index + 1, text: line.slice(2), section }
    } else if (current && /^\s+\S/.test(line)) {
      current.text += ` ${line.trim().replace(/^[-\d.]+\s+/, '')}`
    }
  }
  flush()
  return result
}
