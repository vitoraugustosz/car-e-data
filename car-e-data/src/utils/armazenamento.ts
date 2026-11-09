export function lerValorSalvo<T>(
  chave: string,
  valorInicial: T,
  ehValido: (valor: unknown) => valor is T,
): T {
  try {
    const textoSalvo = localStorage.getItem(chave);
    if (textoSalvo === null) return valorInicial;

    const valor: unknown = JSON.parse(textoSalvo);
    return ehValido(valor) ? valor : valorInicial;
  } catch {
    return valorInicial;
  }
}

export function gravarValor(chave: string, valor: unknown): boolean {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch {
    return false;
  }
}
