import { marcas } from '../data/marcas';
import { dadosNotaPorModelo } from '../data/notas';
import type { FichaTecnica, Marca, Modelo } from '../types/carro';
import type { MercadosPorModelo, NotaCriterio, NotasModelo, ReferenciaMercado } from '../types/nota';
import { calcularCriterios, calcularNotas } from './notas';
import { codigosFipe } from '../data/fipe';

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
    if (modelo) return { marca, modelo: { ...modelo, ...codigosFipe[modelo.id] } };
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

/**
 * Notas do modelo (geral e por área), calculadas a partir de src/data/notas.ts.
 * `mercadoDaApi` (preço e depreciação vindos da FIPE) tem prioridade sobre o `mercado` manual.
 */
export function notasDoModelo(modelo: Modelo, mercadoDaApi?: ReferenciaMercado): NotasModelo {
  return calcularNotas(dadosNotaPorModelo[modelo.id], mercadoDaApi);
}

/** Os seis critérios da comparação (preço, custo, manutenção, consumo, desempenho e adequação). */
export function criteriosDoModelo(
  modelo: Modelo,
  mercadoDaApi?: ReferenciaMercado,
): NotaCriterio[] {
  return calcularCriterios(dadosNotaPorModelo[modelo.id], mercadoDaApi);
}



export function ordenarModelosPorNota(
  modelos: Modelo[],
  mercados: MercadosPorModelo = {},
): Modelo[] {
  const notaGeral = (modelo: Modelo): number =>
    notasDoModelo(modelo, mercados[modelo.id]).geral ?? -1;

  return [...modelos].sort((a, b) => {
    const diferenca = notaGeral(b) - notaGeral(a);
    return diferenca !== 0 ? diferenca : a.nome.localeCompare(b.nome, 'pt-BR');
  });
}

function normalizarTexto(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/** Marcas cujo nome contém o termo, ignorando maiúsculas e acentos ("citroen" encontra "Citroën"). */
export function filtrarMarcasPorNome(termo: string): Marca[] {
  const busca = normalizarTexto(termo);
  if (!busca) return marcas;
  return marcas.filter((marca) => normalizarTexto(marca.nome).includes(busca));
}
