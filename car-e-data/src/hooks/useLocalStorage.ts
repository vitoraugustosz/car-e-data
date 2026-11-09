import { useEffect, useState } from 'react';
import { gravarValor, lerValorSalvo } from '../utils/armazenamento';

function useLocalStorage<T>(
  chave: string,
  valorInicial: T,
  ehValido: (valor: unknown) => valor is T,
) {
  const [valor, setValor] = useState<T>(() => lerValorSalvo(chave, valorInicial, ehValido));

  useEffect(() => {
    gravarValor(chave, valor);
  }, [chave, valor]);

  return [valor, setValor] as const;
}

export default useLocalStorage;
