import type { ReactNode } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import type { ListasContextoValor, ResultadoLista } from '../types/lista';
import {
  alternarModelo,
  CHAVE_LISTAS,
  criarNovaLista,
  ehListaDeListas,
  listasIniciais,
  validarNomeLista,
} from '../utils/listas';
import { ListasContexto } from './ListasContexto';

interface ListasProviderProps {
  children: ReactNode;
}

export default function ListasProvider({ children }: ListasProviderProps) {
  const [listas, setListas] = useLocalStorage(CHAVE_LISTAS, listasIniciais(), ehListaDeListas);

  function criarLista(nome: string): ResultadoLista {
    const erro = validarNomeLista(nome, listas);
    if (erro) return { erro };

    const lista = criarNovaLista(nome);
    setListas((atuais) => [...atuais, lista]);
    return { lista };
  }

  function renomearLista(id: string, nome: string): ResultadoLista {
    const erro = validarNomeLista(nome, listas, id);
    if (erro) return { erro };

    const listaAtual = listas.find((lista) => lista.id === id);
    if (!listaAtual) return { erro: 'Lista não encontrada.' };

    const nomeLimpo = nome.trim();
    setListas((atuais) =>
      atuais.map((lista) => (lista.id === id ? { ...lista, nome: nomeLimpo } : lista)),
    );
    return { lista: { ...listaAtual, nome: nomeLimpo } };
  }

  function removerLista(id: string): void {
    setListas((atuais) => atuais.filter((lista) => lista.id !== id));
  }

  function alternarModeloNaLista(listaId: string, modeloId: string): void {
    setListas((atuais) =>
      atuais.map((lista) => (lista.id === listaId ? alternarModelo(lista, modeloId) : lista)),
    );
  }

  const valor: ListasContextoValor = {
    listas,
    criarLista,
    renomearLista,
    removerLista,
    alternarModeloNaLista,
  };

  return <ListasContexto.Provider value={valor}>{children}</ListasContexto.Provider>;
}
