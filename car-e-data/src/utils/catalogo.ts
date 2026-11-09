import { marcas } from '../data/marcas';
import type { FichaTecnica, Marca, Modelo } from '../types/carro';

export interface ModeloEncontrado {
  marca: Marca;
  modelo: Modelo;
}

interface CampoFicha {
  chave: keyof FichaTecnica;
  rotulo: string;
}

export interface LinhaFicha {
  rotulo: string;
  valor: string;
}

const camposFicha: CampoFicha[] = [
  { chave: 'anoProducao', rotulo: 'Ano de produção' },
  { chave: 'motorizacao', rotulo: 'Motorização' },
  { chave: 'potencia', rotulo: 'Potência' },
  { chave: 'torque', rotulo: 'Torque' },
  { chave: 'carroceria', rotulo: 'Tipo de carroceria' },
  { chave: 'portaMalas', rotulo: 'Porta-malas' },
  { chave: 'precoReferencia', rotulo: 'Preço de referência' },
];

export const TEXTO_DADO_INDISPONIVEL = 'Dado não disponível';

export function buscarModeloPorId(id: string | undefined): ModeloEncontrado | undefined {
  for (const marca of marcas) {
    const modelo = marca.modelos.find((item) => item.id === id);
    if (modelo) return { marca, modelo };
  }
  return undefined;
}

export function montarLinhasFicha(ficha: FichaTecnica = {}): LinhaFicha[] {
  return camposFicha.map(({ chave, rotulo }) => ({
    rotulo,
    valor: ficha[chave] ?? TEXTO_DADO_INDISPONIVEL,
  }));
}

export function formatarNota(nota: number | undefined): string {
  return nota === undefined ? '—' : nota.toFixed(1);
}

export function buscarModelosPorIds(ids: string[]): Modelo[] {
  return ids
    .map((id) => buscarModeloPorId(id)?.modelo)
    .filter((modelo): modelo is Modelo => modelo !== undefined);
}

function compararPorNota(a: Modelo, b: Modelo): number {
  const diferenca = (b.notaGeral ?? -1) - (a.notaGeral ?? -1);
  return diferenca !== 0 ? diferenca : a.nome.localeCompare(b.nome, 'pt-BR');
}

export function ordenarModelosPorNota(modelos: Modelo[]): Modelo[] {
  return [...modelos].sort(compararPorNota);
}
