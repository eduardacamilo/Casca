export const digitosCnpj = (valor: string) => valor.replace(/\D/g, '').slice(0, 14)

export function mascararCnpj(valor: string) {
  const digitos = digitosCnpj(valor)
  return digitos
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\/\d{4})(\d)/, '$1-$2')
}
