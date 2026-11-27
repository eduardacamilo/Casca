import { storageKey } from '@/lib/storage-key'
export type InspectionAdjustment = {
  id: string
  screen: string
  selector: string
  element: string
  origin: string
  rule?: string
  screens: { title: string; path: string }[]
  comment: string
  status: 'pendente_ia'
  createdAt: string
}

export const INSPECTION_ADJUSTMENTS_KEY = 'protoshell-inspection-adjustments-v1'
export const INSPECTION_METADATA_KEY = 'protoshell-inspection-metadata-v1'
export type InspectionMetadataField = 'origin' | 'rule' | 'evidence'
export type InspectionMetadataEntry = { screen: string; element: string; field: InspectionMetadataField; value: string; updatedAt: string }

/** Guarda comentários do inspetor para futura revisão automatizada. */
export function saveInspectionAdjustment(adjustment: Omit<InspectionAdjustment, 'id' | 'status' | 'createdAt'>) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(INSPECTION_ADJUSTMENTS_KEY)) ?? '[]')
    const list: InspectionAdjustment[] = Array.isArray(saved) ? saved : []
    list.push({ ...adjustment, id: crypto.randomUUID(), status: 'pendente_ia', createdAt: new Date().toISOString() })
    localStorage.setItem(storageKey(INSPECTION_ADJUSTMENTS_KEY), JSON.stringify(list))
    return true
  } catch {
    return false
  }
}

/** Salva um metadado informado pelo analista para o elemento inspecionado. */
export function saveInspectionMetadata(entry: Omit<InspectionMetadataEntry, 'updatedAt'>) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(INSPECTION_METADATA_KEY)) ?? '[]')
    const list: InspectionMetadataEntry[] = Array.isArray(saved) ? saved : []
    const index = list.findIndex((item) => item.screen === entry.screen && item.element === entry.element && item.field === entry.field)
    const value = { ...entry, updatedAt: new Date().toISOString() }
    if (index >= 0) list[index] = value
    else list.push(value)
    localStorage.setItem(storageKey(INSPECTION_METADATA_KEY), JSON.stringify(list))
    return true
  } catch {
    return false
  }
}

export function loadInspectionMetadata(screen: string, element: string) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(INSPECTION_METADATA_KEY)) ?? '[]')
    const list: InspectionMetadataEntry[] = Array.isArray(saved) ? saved : []
    return Object.fromEntries(list
      .filter((item) => item.screen === screen && item.element === element)
      .map((item) => [item.field, item.value])) as Partial<Record<InspectionMetadataField, string>>
  } catch {
    return {}
  }
}

export function loadAllInspectionMetadata(): InspectionMetadataEntry[] {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(INSPECTION_METADATA_KEY)) ?? '[]')
    return Array.isArray(saved) ? saved.filter((item): item is InspectionMetadataEntry =>
      item && typeof item.screen === 'string' && typeof item.element === 'string' &&
      ['origin', 'rule', 'evidence'].includes(item.field) && typeof item.value === 'string',
    ) : []
  } catch {
    return []
  }
}

export function loadInspectionAdjustments(): InspectionAdjustment[] {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(INSPECTION_ADJUSTMENTS_KEY)) ?? '[]')
    return Array.isArray(saved) ? saved.filter((item): item is InspectionAdjustment =>
      item && typeof item.id === 'string' && typeof item.screen === 'string' &&
      typeof item.element === 'string' && typeof item.comment === 'string',
    ) : []
  } catch {
    return []
  }
}
