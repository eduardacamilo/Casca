import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Escala tipográfica própria (text-titulo, text-secao…, ver @theme em index.css): é tamanho de fonte, não cor.
const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: ["titulo", "secao", "subsecao", "destaque", "rotulo"] }] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
