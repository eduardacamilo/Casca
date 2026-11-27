import { useSyncExternalStore } from 'react'

// Perfil ativo dentro do protótipo, enviado pela casca. Use nas telas:
//   const perfil = useProfile(); if (perfil === 'Perfil Exemplo A') …
// Fora da casca (aba aberta por "Abrir protótipo"), o perfil vem da URL (?perfil=).
let current = new URLSearchParams(location.search).get('perfil') ?? ''
let inShell = false
const subs = new Set<() => void>()
export type ImpersonatedUser = { nome: string; email: string; perfil: string; returnProfile: string; ocultarAcoesAdmin: boolean }
let impersonated: ImpersonatedUser | null = null
const notify = () => subs.forEach((f) => f())

addEventListener('message', (e: MessageEvent) => {
  if (e.origin === location.origin && e.data?.src === 'protoshell-shell' && e.data.profile) {
    const firstMessage = !inShell
    inShell = true
    const changed = e.data.profile !== current && !impersonated
    if (changed) current = e.data.profile
    if (firstMessage || changed) notify()
  }
})

export function useInShell() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => void subs.delete(f)),
    () => inShell,
  )
}

export function useProfile() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => void subs.delete(f)),
    () => current,
  )
}

export function useImpersonatedUser() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => void subs.delete(f)),
    () => impersonated,
  )
}

export function accessAsUser(user: { nome: string; email: string; perfil: string }, ocultarAcoesAdmin: boolean) {
  impersonated = { ...user, returnProfile: current, ocultarAcoesAdmin }
  current = user.perfil
  notify()
}

export function endAccessAsUser() {
  if (!impersonated) return
  current = impersonated.returnProfile
  impersonated = null
  notify()
}
