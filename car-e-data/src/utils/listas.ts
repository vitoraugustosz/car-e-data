import type { ListaModelos } from '../types/lista';

export const CHAVE_LISTAS = 'car-e-data:listas';
export const TAMANHO_MAXIMO_NOME_LISTA = 40;

export function listasIniciais(): ListaModelos[] {
  return [{ id: 'favoritos', nome: 'Favoritos', modeloIds: [] }];
}

function ehRegistro(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null;
}

function ehListaModelos(valor: unknown): valor is ListaModelos {
  if (!ehRegistro(valor)) return false;

  const { id, nome, modeloIds } = valor;
  return (
    typeof id === 'string' &&
    typeof nome === 'string' &&
    Array.isArray(modeloIds) &&
    modeloIds.every((item) => typeof item === 'string')
  );
}

export function ehListaDeListas(valor: unknown): valor is ListaModelos[] {
  return Array.isArray(valor) && valor.every(ehListaModelos);
}

export function validarNomeLista(
  nome: string,
  listas: ListaModelos[],
  idIgnorado?: string,
): string | undefined {
  const nomeLimpo = nome.trim();
  if (nomeLimpo === '') return 'Informe um nome para a lista.';
  if (nomeLimpo.length > TAMANHO_MAXIMO_NOME_LISTA) {
    return `O nome deve ter no máximo ${TAMANHO_MAXIMO_NOME_LISTA} caracteres.`;
  }

  const repetido = listas.some(
    (lista) => lista.id !== idIgnorado && lista.nome.toLowerCase() === nomeLimpo.toLowerCase(),
  );
  return repetido ? 'Já existe uma lista com esse nome.' : undefined;
}

export function criarNovaLista(nome: string): ListaModelos {
  return { id: crypto.randomUUID(), nome: nome.trim(), modeloIds: [] };
}

export function listaContemModelo(lista: ListaModelos, modeloId: string): boolean {
  return lista.modeloIds.includes(modeloId);
}

export function existeModeloEmAlgumaLista(listas: ListaModelos[], modeloId: string): boolean {
  return listas.some((lista) => listaContemModelo(lista, modeloId));
}

export function alternarModelo(lista: ListaModelos, modeloId: string): ListaModelos {
  const modeloIds = listaContemModelo(lista, modeloId)
    ? lista.modeloIds.filter((id) => id !== modeloId)
    : [...lista.modeloIds, modeloId];

  return { ...lista, modeloIds };
}

export function descreverQuantidade(quantidade: number): string {
  return quantidade === 1 ? '1 modelo' : `${quantidade} modelos`;
}
