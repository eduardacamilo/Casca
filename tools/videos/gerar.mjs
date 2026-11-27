import { readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gerar, pastaPublica } from './motor.mjs'

const aqui = dirname(fileURLToPath(import.meta.url))
const ids = readdirSync(join(aqui, 'roteiros')).filter((f) => f.endsWith('.mjs')).map((f) => f.replace('.mjs', ''))
const alvo = process.argv[2]
const lista = !alvo || alvo === 'todos' ? ids : [alvo]
for (const id of lista) {
  const { default: roteiro } = await import(`./roteiros/${id}.mjs`)
  await gerar({ id, ...roteiro, saida: join(pastaPublica, `${id}.mp4`) })
}
