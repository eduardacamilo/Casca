export const digitosTelefone = (valor: string) => valor.replace(/\D/g, '').slice(0, 11)

export function mascararTelefone(valor: string) {
  const digitos = digitosTelefone(valor)
  if (digitos.length <= 2) return digitos
  const local = digitos.slice(2)
  const prefixo = digitos.length > 10 ? 5 : 4
  return `(${digitos.slice(0, 2)}) ${local.slice(0, prefixo)}${local.length > prefixo ? `-${local.slice(prefixo)}` : ''}`
}
