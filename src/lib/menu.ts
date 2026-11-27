// Setores do menu lateral também dão contexto ao breadcrumb; organizadores servem só ao menu.
// Setores do menu (na ordem); setor sem telas visíveis não aparece.
// Conjunto mínimo do ProtoShell: tudo fica em "Geral", exceto a vitrine do Design System ("Sistema",
// que já fica fora do menu por ser `hidden` em src/screens.ts). Adicione setores conforme crescer o menu.
export const secoes = ['Geral', 'Sistema'] as const
export const secaoDe = (path: string, _perfil?: string): (typeof secoes)[number] =>
  path.startsWith('/componentes') ? 'Sistema' : 'Geral'

// Organizadores dentro de cada setor (menus longos); o Painel fica solto no topo.
// Vazio no conjunto mínimo — adicione entradas quando o menu de um setor crescer o bastante para agrupar.
export const subgrupos: Record<string, [string, string[]][]> = {}
export const subgrupoDe = (sec: string, path: string) => subgrupos[sec]?.find(([, ps]) => ps.some((p) => path.startsWith(p)))?.[0] ?? ''

// Nome da tela no menu, na busca e no título. Sobrescreva aqui quando um perfil precisar ver um rótulo
// diferente do título padrão da tela (ex.: um mesmo caminho com nomes diferentes por perfil).
export const tituloTela = (_path: string, titulo: string, _perfil?: string) => titulo
