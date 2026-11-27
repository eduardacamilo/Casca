import { storageKey } from '@/lib/storage-key'
export type MacroReviewResult = 'alinhado' | 'ajustar-projeto' | 'revisar-macro' | 'decidir'
export type MacroReview = { itemId: string; result: MacroReviewResult; note: string; updatedAt: string }

export const MACRO_REVIEWS_KEY = 'protoshell-macro-alignment-reviews-v1'

export function loadMacroReviews(): Record<string, MacroReview> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(storageKey(MACRO_REVIEWS_KEY)) ?? '{}')
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    return Object.fromEntries(Object.entries(parsed).filter((entry): entry is [string, MacroReview] => {
      const value = entry[1] as Partial<MacroReview> | null
      return !!value && typeof value.itemId === 'string' &&
        ['alinhado', 'ajustar-projeto', 'revisar-macro', 'decidir'].includes(value.result ?? '') &&
        typeof value.note === 'string' && typeof value.updatedAt === 'string'
    }))
  } catch {
    return {}
  }
}

export function saveMacroReview(itemId: string, result: MacroReviewResult, note: string) {
  try {
    const reviews = loadMacroReviews()
    reviews[itemId] = { itemId, result, note, updatedAt: new Date().toISOString() }
    localStorage.setItem(storageKey(MACRO_REVIEWS_KEY), JSON.stringify(reviews))
    return true
  } catch {
    return false
  }
}

export function removeMacroReview(itemId: string) {
  try {
    const reviews = loadMacroReviews()
    delete reviews[itemId]
    localStorage.setItem(storageKey(MACRO_REVIEWS_KEY), JSON.stringify(reviews))
    return true
  } catch {
    return false
  }
}
