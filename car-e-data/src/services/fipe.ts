import type {
  ItemFipe,
  PrecoHistoricoFipe,
  ReferenciaFipe,
  TipoVeiculoFipe,
  VeiculoFipe,
} from '../types/fipe';

/*
  Cliente da API da FIPE (https://fipe.api.br/docs/api). Ainda não é usado pelas telas.
  Sem token a API aceita poucas requisições por dia.
*/

const URL_BASE_PADRAO = 'https://fipe.api.br/api/v2';

function lerVariavelDeAmbiente(valor: unknown): string | undefined {
  return typeof valor === 'string' && valor !== '' ? valor : undefined;
}

const urlBase = lerVariavelDeAmbiente(import.meta.env.VITE_FIPE_BASE_URL) ?? URL_BASE_PADRAO;
const token = lerVariavelDeAmbiente(import.meta.env.VITE_FIPE_TOKEN);

export class ErroFipe extends Error {
  readonly status: number;

  constructor(mensagem: string, status: number) {
    super(mensagem);
    this.name = 'ErroFipe';
    this.status = status;
  }
}

const STATUS_RESPOSTA_INVALIDA = 0;

type Objeto = Record<string, unknown>;

function ehObjeto(valor: unknown): valor is Objeto {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}

function respostaInvalida(): ErroFipe {
  return new ErroFipe(
    'A resposta da FIPE veio em um formato inesperado.',
    STATUS_RESPOSTA_INVALIDA,
  );
}

function lerTexto(objeto: Objeto, campo: string): string {
  const valor = objeto[campo];
  if (typeof valor === 'string') return valor;
  if (typeof valor === 'number') return String(valor);
  throw respostaInvalida();
}

function lerNumero(objeto: Objeto, campo: string): number {
  const valor = Number(objeto[campo]);
  if (!Number.isFinite(valor)) throw respostaInvalida();
  return valor;
}

function lerLista(valor: unknown): Objeto[] {
  if (!Array.isArray(valor) || !valor.every(ehObjeto)) throw respostaInvalida();
  return valor;
}

function lerItem(objeto: Objeto): ItemFipe {
  return { code: lerTexto(objeto, 'code'), name: lerTexto(objeto, 'name') };
}

function lerReferencia(objeto: Objeto): ReferenciaFipe {
  return { code: lerTexto(objeto, 'code'), month: lerTexto(objeto, 'month') };
}

function lerPrecoHistorico(objeto: Objeto): PrecoHistoricoFipe {
  return {
    month: lerTexto(objeto, 'month'),
    price: lerTexto(objeto, 'price'),
    reference: lerTexto(objeto, 'reference'),
  };
}

function lerTextoOpcional(objeto: Objeto, campo: string): string {
  const valor = objeto[campo];
  return typeof valor === 'string' || typeof valor === 'number' ? String(valor) : '';
}

function lerVeiculo(valor: unknown): VeiculoFipe {
  if (!ehObjeto(valor)) throw respostaInvalida();
  const historico = (valor.priceHistory === undefined ? [] : lerLista(valor.priceHistory)).map(
    lerPrecoHistorico,
  );
  const maisRecente = historico[0];
  return {
    brand: lerTexto(valor, 'brand'),
    model: lerTexto(valor, 'model'),
    modelYear: lerNumero(valor, 'modelYear'),
    codeFipe: lerTexto(valor, 'codeFipe'),
    fuel: lerTexto(valor, 'fuel'),
    price: lerTextoOpcional(valor, 'price') || (maisRecente?.price ?? ''),
    referenceMonth: lerTextoOpcional(valor, 'referenceMonth') || (maisRecente?.month ?? ''),
    priceHistory: historico,
  };
}

async function requisitar(caminho: string, referencia?: string): Promise<unknown> {
  const url = new URL(`${urlBase}${caminho}`);
  if (referencia) url.searchParams.set('reference', referencia);

  const cabecalhos: Record<string, string> = { Accept: 'application/json' };
  if (token) cabecalhos.Authorization = `Bearer ${token}`;

  const resposta = await fetch(url, { headers: cabecalhos });
  if (!resposta.ok) {
    throw new ErroFipe(`A FIPE respondeu com erro ${resposta.status}.`, resposta.status);
  }
  return resposta.json();
}

/** Guarda a promessa de cada caminho para não repetir a mesma consulta na sessão. */
const cache = new Map<string, Promise<unknown>>();

function requisitarComCache(caminho: string, referencia?: string): Promise<unknown> {
  const chave = `${caminho}?${referencia ?? ''}`;
  const guardada = cache.get(chave);
  if (guardada) return guardada;

  const promessa = requisitar(caminho, referencia).catch((erro: unknown) => {
    cache.delete(chave);
    throw erro;
  });
  cache.set(chave, promessa);
  return promessa;
}

export async function listarReferencias(): Promise<ReferenciaFipe[]> {
  return lerLista(await requisitarComCache('/references')).map(lerReferencia);
}

export async function listarMarcas(tipo: TipoVeiculoFipe = 'cars'): Promise<ItemFipe[]> {
  return lerLista(await requisitarComCache(`/${tipo}/brands`)).map(lerItem);
}

export async function listarModelos(
  marcaId: string,
  tipo: TipoVeiculoFipe = 'cars',
): Promise<ItemFipe[]> {
  return lerLista(await requisitarComCache(`/${tipo}/brands/${marcaId}/models`)).map(lerItem);
}

export async function listarAnos(
  marcaId: string,
  modeloId: string,
  tipo: TipoVeiculoFipe = 'cars',
): Promise<ItemFipe[]> {
  const caminho = `/${tipo}/brands/${marcaId}/models/${modeloId}/years`;
  return lerLista(await requisitarComCache(caminho)).map(lerItem);
}

/** Preço de um modelo/ano. `anoId` tem o formato "2008-1" (ano e combustível). */
export async function buscarVeiculo(
  marcaId: string,
  modeloId: string,
  anoId: string,
  tipo: TipoVeiculoFipe = 'cars',
): Promise<VeiculoFipe> {
  const caminho = `/${tipo}/brands/${marcaId}/models/${modeloId}/years/${anoId}`;
  return lerVeiculo(await requisitarComCache(caminho));
}

/** Preço pelo código FIPE (ex.: "005340-6"), sem precisar navegar marca → modelo → ano. */
export async function buscarVeiculoPorCodigoFipe(
  codigoFipe: string,
  anoId: string,
  tipo: TipoVeiculoFipe = 'cars',
): Promise<VeiculoFipe> {
  return lerVeiculo(await requisitarComCache(`/${tipo}/${codigoFipe}/years/${anoId}`));
}

/** Preço atual mais o histórico mensal: é daqui que sai a depreciação anual (δ). */
export async function buscarHistoricoPorCodigoFipe(
  codigoFipe: string,
  anoId: string,
  tipo: TipoVeiculoFipe = 'cars',
): Promise<VeiculoFipe> {
  return lerVeiculo(await requisitarComCache(`/${tipo}/${codigoFipe}/years/${anoId}/history`));
}
