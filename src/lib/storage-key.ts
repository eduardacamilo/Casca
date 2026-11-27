import { storageNamespace } from '@/projeto'

// Chave de armazenamento local (localStorage/sessionStorage) no namespace do projeto: "<namespace>:<nome>".
// Toda chave da casca e do protótipo passa por aqui, para que projetos diferentes não compartilhem dados.
export const storageKey = (name: string) => `${storageNamespace}:${name}`
