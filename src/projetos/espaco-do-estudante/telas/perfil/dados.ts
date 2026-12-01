// Dados fictícios do Perfil (Figma ↳ Estudante › Perfil). Valores copiados do Figma; o nome segue a estudante do
// cabeçalho do Perfil (Talya Fernandes) no lugar de "Jaqueline de Silva Nunes".
export const dadosPessoais = [
  { rotulo: 'Nome', valor: 'Talya Fernandes' },
  { rotulo: 'CPF', valor: '794.560.099-98' },
  { rotulo: 'RG', valor: '14.362.150-6' },
  { rotulo: 'Nascimento', valor: '18/02/2011' },
]
// Endereço (7029) e endereço do Polo EaD (7052, sem o País)
export const endereco = [
  { rotulo: 'CEP', valor: '01234-567' },
  { rotulo: 'País', valor: 'Brasil' },
  { rotulo: 'Estado', valor: 'Santa Catarina' },
  { rotulo: 'Cidade', valor: 'SESI/SC - Capivari de baixo' },
  { rotulo: 'Bairro', valor: 'Florianópolis' },
  { rotulo: 'Rua', valor: 'Avenida das Palmeiras' },
  { rotulo: 'Número', valor: '456' },
]
export const polo = { nome: 'Centro de Educação e Tecnologias Arivaldo Silveira Fontes', endereco: endereco.filter((c) => c.rotulo !== 'País') }
