// Seed genérico do ProtoShell: dados fictícios mínimos para a tela de exemplo (src/pages/produtos.tsx).
// Ao clonar o ProtoShell para um novo protótipo, substitua este tipo e este seed pelos dados reais do produto.
// Ao mudar o formato de uma coleção, troque o sufixo de versão da chave (ex.: 'itens-exemplo-v1' → '-v2') para descartar dados antigos.
import { useCollection } from './db'

export type StatusItemExemplo = 'Rascunho' | 'Em revisão' | 'Publicado'
export const statusItemExemplo: StatusItemExemplo[] = ['Rascunho', 'Em revisão', 'Publicado']

export type ItemExemplo = {
  id: string
  nome: string
  categoria: string
  responsavel: string
  status: StatusItemExemplo
  descricao?: string
  criadoEm: string
}

const itensExemplo: ItemExemplo[] = [
  { id: '1', nome: 'Item de exemplo A', categoria: 'Categoria 1', responsavel: 'Pessoa Exemplo A', status: 'Publicado', descricao: 'Descrição fictícia do item A, só para ilustrar o formulário de detalhes.', criadoEm: '2026-01-12T09:00:00' },
  { id: '2', nome: 'Item de exemplo B', categoria: 'Categoria 2', responsavel: 'Pessoa Exemplo B1', status: 'Em revisão', descricao: 'Descrição fictícia do item B.', criadoEm: '2026-02-03T10:30:00' },
  { id: '3', nome: 'Item de exemplo C', categoria: 'Categoria 1', responsavel: 'Pessoa Exemplo B2', status: 'Rascunho', criadoEm: '2026-02-20T14:15:00' },
]

export const useItensExemplo = () => useCollection<ItemExemplo>('itens-exemplo-v1', itensExemplo)
