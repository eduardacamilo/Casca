import { useEffect, useState } from 'react'
import { storageKey } from '@/lib/storage-key'

export type ScreenComment = { id: string; screen: string; author: string; text: string; createdAt: string; editedAt?: string }
const STORAGE_KEY = 'protoshell-screen-comments'
const UPDATED_EVENT = 'protoshell-screen-comments-updated'
const read = (): ScreenComment[] => {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey(STORAGE_KEY)) ?? '[]')
    return Array.isArray(value) ? value.filter((item) => item && typeof item.id === 'string' && typeof item.screen === 'string' && typeof item.text === 'string') : []
  } catch { return [] }
}

export function useScreenComments(screen: string) {
  const [comments, setComments] = useState<ScreenComment[]>(read)
  useEffect(() => {
    const sync = (event: StorageEvent) => { if (event.key === STORAGE_KEY) setComments(read()) }
    const syncLocal = () => setComments(read())
    addEventListener('storage', sync)
    addEventListener(UPDATED_EVENT, syncLocal)
    return () => {
      removeEventListener('storage', sync)
      removeEventListener(UPDATED_EVENT, syncLocal)
    }
  }, [])
  const add = (author: string, text: string) => {
    const next = [...read(), { id: crypto.randomUUID(), screen, author, text, createdAt: new Date().toISOString() }]
    try {
      localStorage.setItem(storageKey(STORAGE_KEY), JSON.stringify(next))
      setComments(next)
      dispatchEvent(new Event(UPDATED_EVENT))
      return true
    } catch { return false }
  }
  const update = (id: string, text: string) => {
    const current = read()
    if (!text.trim() || !current.some((comment) => comment.id === id && comment.screen === screen)) return false
    const next = current.map((comment) => comment.id === id && comment.screen === screen ? { ...comment, text: text.trim(), editedAt: new Date().toISOString() } : comment)
    try {
      localStorage.setItem(storageKey(STORAGE_KEY), JSON.stringify(next))
      setComments(next)
      dispatchEvent(new Event(UPDATED_EVENT))
      return true
    } catch { return false }
  }
  return { comments: comments.filter((comment) => comment.screen === screen), add, update }
}
