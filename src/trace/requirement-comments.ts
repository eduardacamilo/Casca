import { useEffect, useState } from 'react'
import { storageKey } from '@/lib/storage-key'

export type RequirementComment = {
  id: string
  requirementId: string
  author: string
  text: string
  createdAt: string
  editedAt?: string
}

const STORAGE_KEY = 'protoshell-requirement-comments'
const read = (): RequirementComment[] => {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey(STORAGE_KEY)) ?? '[]')
    return Array.isArray(value) ? value.filter((item) => item && typeof item.id === 'string' && typeof item.requirementId === 'string' && typeof item.text === 'string') : []
  } catch { return [] }
}

export function useRequirementComments() {
  const [comments, setComments] = useState<RequirementComment[]>(read)
  const [error, setError] = useState('')
  useEffect(() => {
    const sync = (event: StorageEvent) => { if (event.key === STORAGE_KEY) setComments(read()) }
    addEventListener('storage', sync)
    return () => removeEventListener('storage', sync)
  }, [])
  const add = (requirementId: string, author: string, text: string) => {
    const next = [...read(), { id: crypto.randomUUID(), requirementId, author, text, createdAt: new Date().toISOString() }]
    try {
      localStorage.setItem(storageKey(STORAGE_KEY), JSON.stringify(next))
      setComments(next)
      setError('')
      return true
    } catch {
      setError('Não foi possível salvar o comentário neste navegador.')
      return false
    }
  }
  const update = (id: string, text: string) => {
    const current = read()
    if (!text.trim() || !current.some((comment) => comment.id === id)) return false
    const next = current.map((comment) => comment.id === id ? { ...comment, text: text.trim(), editedAt: new Date().toISOString() } : comment)
    try {
      localStorage.setItem(storageKey(STORAGE_KEY), JSON.stringify(next))
      setComments(next)
      setError('')
      return true
    } catch {
      setError('Não foi possível salvar a edição neste navegador.')
      return false
    }
  }
  return { comments, add, update, error }
}
