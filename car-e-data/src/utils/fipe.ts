import type { PrecoHistoricoFipe } from '../types/fipe';
import type { ReferenciaMercado } from '../types/nota';
import { calcularDepreciacaoAnual } from './notas';

const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

const MESES_POR_ANO = 12;

interface PrecoDatado {
  meses: number;
  preco: number;
}

/** Converte "R$ xx.xxx,xx" em xxxxx.xx. Devolve `undefined` se o texto não for um preço. */
export function precoFipeParaNumero(texto: string): number | undefined {
  const limpo = texto.replace(/[^\d,]/g, '').replace(',', '.');
  const valor = Number(limpo);
  return limpo !== '' && Number.isFinite(valor) ? valor : undefined;
}

/** Converte "abril de 2024" em meses corridos desde o ano 0, prs subtrair duas datas <-----------. */
export function mesReferenciaParaMeses(texto: string): number | undefined {
  const [nomeMes, , ano] = texto.toLowerCase().trim().split(' ');
  const indice = MESES.indexOf(nomeMes ?? '');
  const anoNumero = Number(ano);
  if (indice === -1 || !Number.isInteger(anoNumero)) return undefined;
  return anoNumero * MESES_POR_ANO + indice;
}

function datarPreco({ month, price }: PrecoHistoricoFipe): PrecoDatado | undefined {
  const meses = mesReferenciaParaMeses(month);
  const preco = precoFipeParaNumero(price);
  return meses === undefined || preco === undefined ? undefined : { meses, preco };
}

/**
 * Transforma o histórico de preços da FIPE de um modelo/ano em `ReferenciaMercado`:
 * preço = o mais recente; depreciação anual = queda entre o mais antigo e o mais recente.
 * Devolve `undefined` se houver menos de dois preços legíveis ou se o intervalo for zero,
 * e a nota de custo fica pendente em vez de usar um número errado.
 */
export function referenciaMercadoDoHistorico(
  historico: PrecoHistoricoFipe[],
): ReferenciaMercado | undefined {
  const datados = historico
    .map(datarPreco)
    .filter((item): item is PrecoDatado => item !== undefined)
    .sort((a, b) => a.meses - b.meses);
  const maisAntigo = datados[0];
  const maisRecente = datados[datados.length - 1];
  if (!maisAntigo || !maisRecente || maisRecente.meses === maisAntigo.meses) return undefined;

  const anos = (maisRecente.meses - maisAntigo.meses) / MESES_POR_ANO;
  return {
    preco: maisRecente.preco,
    depreciacaoAnual: calcularDepreciacaoAnual(maisAntigo.preco, maisRecente.preco, anos),
  };
}
