import { useSyncExternalStore } from 'react'
import type { CartaoSalvo } from '../../design-system/componentes/financeiro'
import { cartoesIniciais } from './dados'
// Cartões salvos do estudante, compartilhados entre Financeiro › Meus cartões e a Rematrícula (método de pagamento): um cartão
// novo cadastrado em uma das telas aparece na outra enquanto o protótipo está aberto.
export type CartoesGuardados = { senai: CartaoSalvo[]; sesi: CartaoSalvo[] }
let cartoes: CartoesGuardados = cartoesIniciais
const ouvintes = new Set<() => void>()
export const useCartoes = () => useSyncExternalStore((o) => { ouvintes.add(o); return () => ouvintes.delete(o) }, () => cartoes)
export function salvarCartoes(novo: CartoesGuardados) { cartoes = novo; ouvintes.forEach((o) => o()) }
