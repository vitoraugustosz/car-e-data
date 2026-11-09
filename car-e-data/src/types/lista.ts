export interface ListaModelos {
  id: string;
  nome: string;
  modeloIds: string[];
}

export type ResultadoLista = { lista: ListaModelos } | { erro: string };

export interface ListasContextoValor {
  listas: ListaModelos[];
  criarLista: (nome: string) => ResultadoLista;
  renomearLista: (id: string, nome: string) => ResultadoLista;
  removerLista: (id: string) => void;
  alternarModeloNaLista: (listaId: string, modeloId: string) => void;
}
