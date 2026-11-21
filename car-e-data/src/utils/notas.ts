import type {
  AreaNota,
  ComparacaoArea,
  Destaque,
  DadosAdequacao,
  DadosCusto,
  DadosManutencao,
  DadosNota,
  LinhaCriterio,
  NotaCriterio,
  NotasModelo,
  ReferenciaMercado,
} from '../types/nota';

/**
 * Parâmetros globais do cálculo. A nota de um modelo não depende de quem está olhando:
 * renda, reserva, idade, seguro, financiamento e gosto pessoal ficam de fora.
 * Tudo que é "limite" ou "referência" é calibração e pode ser ajustado aqui, em um só lugar.
 */
export const PARAMETROS_NOTA = {
  /** H: por quanto tempo se espera ficar com o carro, em meses. */
  horizonteMeses: 60,
  /** B: custos burocráticos de compra (transferência etc.), como fração do preço. */
  custoBurocraticoPercentual: 0.03,
  /** Uso mensal de referência, igual para todos os modelos. */
  usoMensalKm: { cidade: 600, estrada: 400 },
  /** Gasolina comum, média nacional da ANP na semana de 1 a 7/11/2026. */
  precoCombustivel: 6.47,
  /** K, em R$/mês: no limite `min` a nota é 10; no `max`, 0. */
  limitesCustoMensal: { min: 600, max: 1600 },
  /** C0 + maior reparo plausível, em R$: no limite `min` a nota é 10; no `max`, 0. */
  limitesCapitalInicial: { min: 10_000, max: 50_000 },
  pesosCusto: { custoMensal: 0.6, capitalInicial: 0.4 },
  /** Soma 0,90 (o documento original não fecha 1,00); o cálculo normaliza pela soma. */
  pesosManutencao: { confiabilidade: 0.35, simplicidade: 0.15, pecas: 0.2, maoDeObra: 0.2 },
  /** Sem o peso de tamanho (0,03), que dependia do tamanho ideal de cada pessoa. */
  pesosAdequacao: {
    esforcoDiario: 0.32,
    tecnologia: 0.17,
    conforto: 0.2,
    potencia: 0.14,
    espacoInterno: 0.1,
    portaMalas: 0.04,
  },
  /** Parte subjetiva da adequação. Soma 1,00. */
  pesosAdequacaoSubjetiva: { aparencia: 0.25, desejabilidade: 0.45, historia: 0.1, conceito: 0.2 },
  /** A partir daqui a nota de potência e de porta-malas chega a 10. */
  referenciaPotenciaCv: 100,
  referenciaPortaMalasLitros: 350,
  /** Comparação, nota de preço (R$): no `min` a nota é 10; no `max`, 0. */
  limitesPreco: { min: 10_000, max: 60_000 },
  /** Comparação, nota de consumo (combustível em R$/mês): no `min` a nota é 10; no `max`, 0. */
  limitesCombustivelMensal: { min: 300, max: 800 },
  /** Comparação, nota de desempenho: a partir daqui a potência rende nota 10. */
  referenciaDesempenhoCv: 150,
  /** Média geométrica ponderada da nota geral. */
  pesosGeral: { custo: 0.5, manutencao: 0.25, adequacao: 0.25 },
} as const;

export const AREAS_NOTA: readonly AreaNota[] = ['custo', 'manutencao', 'adequacao'];

export const ROTULOS_AREA: Record<AreaNota | 'geral', string> = {
  geral: 'Nota geral',
  custo: 'Custo',
  manutencao: 'Manutenção',
  adequacao: 'Adequação',
};

/** Diferença abaixo disso aparece como a mesma nota (uma casa decimal) e conta como empate. */
const TOLERANCIA_EMPATE = 0.05;

interface ResultadoIndice {
  nota?: number;
  pendencias: string[];
}

function limitar(valor: number, min: number, max: number): number {
  return Math.min(Math.max(valor, min), max);
}

function ehPositivo(valor: number | undefined): valor is number {
  return typeof valor === 'number' && Number.isFinite(valor) && valor > 0;
}

function ehNaoNegativo(valor: number | undefined): valor is number {
  return typeof valor === 'number' && Number.isFinite(valor) && valor >= 0;
}

function ehNota(valor: number | undefined): valor is number {
  return typeof valor === 'number' && Number.isFinite(valor) && valor >= 0 && valor <= 10;
}

/** f(x) do documento: menor é melhor. `min` rende 10, `max` rende 0, linear no meio. */
export function notaMenorMelhor(x: number, limites: { min: number; max: number }): number {
  return 10 * limitar((limites.max - x) / (limites.max - limites.min), 0, 1);
}

/** "Mínimo necessário" do documento, com a referência global no lugar do mínimo pessoal. */
export function notaPorReferencia(x: number, referencia: number): number {
  return 10 * Math.min(1, x / referencia);
}

function mediaPonderada(itens: { nota: number; peso: number }[]): number {
  const somaPesos = itens.reduce((soma, { peso }) => soma + peso, 0);
  return itens.reduce((soma, { nota, peso }) => soma + nota * peso, 0) / somaPesos;
}

/** δ anual a partir de dois preços da FIPE. Nunca negativo: o modelo não é tratado como investimento. */
export function calcularDepreciacaoAnual(
  precoAnterior: number,
  precoAtual: number,
  anosEntreOsPrecos: number,
): number {
  const razao = precoAtual / precoAnterior;
  return Math.max(0, 1 - Math.pow(razao, 1 / anosEntreOsPrecos));
}

/** Cg: combustível por mês no uso de referência. */
export function custoCombustivelMensal(
  consumoCidadeKmL: number,
  consumoEstradaKmL: number,
): number {
  const { usoMensalKm, precoCombustivel } = PARAMETROS_NOTA;
  const litros = usoMensalKm.cidade / consumoCidadeKmL + usoMensalKm.estrada / consumoEstradaKmL;
  return litros * precoCombustivel;
}

/** V_H: preço de revenda depois do horizonte H. */
export function valorDeRevenda(preco: number, depreciacaoAnual: number): number {
  const { horizonteMeses } = PARAMETROS_NOTA;
  return preco * Math.pow(1 - Math.max(0, depreciacaoAnual), horizonteMeses / 12);
}

/** K: tudo que o carro custa por mês, somando o uso e a desvalorização diluída no horizonte. */
export function custoMensalTotal(custo: Required<DadosCusto>, mercado: ReferenciaMercado): number {
  const { horizonteMeses, custoBurocraticoPercentual } = PARAMETROS_NOTA;
  const custoInicial = mercado.preco * (1 + custoBurocraticoPercentual);
  const perdaDeValor = custoInicial - valorDeRevenda(mercado.preco, mercado.depreciacaoAnual);
  const manutencaoMensal = (custo.manutencaoPreventivaAnual + custo.manutencaoReparoAnual) / 12;
  const combustivel = custoCombustivelMensal(custo.consumoCidadeKmL, custo.consumoEstradaKmL);
  return perdaDeValor / horizonteMeses + manutencaoMensal + combustivel;
}

/** Quanto é preciso ter para comprar o carro e ainda cobrir o maior reparo plausível. */
export function capitalInicial(custo: Required<DadosCusto>, mercado: ReferenciaMercado): number {
  const custoInicial = mercado.preco * (1 + PARAMETROS_NOTA.custoBurocraticoPercentual);
  return custoInicial + custo.maiorReparoPlausivel;
}

export function indiceCusto(
  custo: DadosCusto | undefined,
  mercado: ReferenciaMercado | undefined,
): ResultadoIndice {
  const pendencias: string[] = [];
  if (!ehPositivo(mercado?.preco)) pendencias.push('mercado.preco');
  if (!ehNaoNegativo(mercado?.depreciacaoAnual)) pendencias.push('mercado.depreciacaoAnual');
  if (!ehPositivo(custo?.consumoCidadeKmL)) pendencias.push('custo.consumoCidadeKmL');
  if (!ehPositivo(custo?.consumoEstradaKmL)) pendencias.push('custo.consumoEstradaKmL');
  if (!ehNaoNegativo(custo?.manutencaoPreventivaAnual)) {
    pendencias.push('custo.manutencaoPreventivaAnual');
  }
  if (!ehNaoNegativo(custo?.manutencaoReparoAnual)) pendencias.push('custo.manutencaoReparoAnual');
  if (!ehNaoNegativo(custo?.maiorReparoPlausivel)) pendencias.push('custo.maiorReparoPlausivel');
  if (pendencias.length > 0 || !custo || !mercado) return { pendencias };

  const completo = custo as Required<DadosCusto>;
  const { limitesCustoMensal, limitesCapitalInicial, pesosCusto } = PARAMETROS_NOTA;
  const nota =
    pesosCusto.custoMensal *
      notaMenorMelhor(custoMensalTotal(completo, mercado), limitesCustoMensal) +
    pesosCusto.capitalInicial *
      notaMenorMelhor(capitalInicial(completo, mercado), limitesCapitalInicial);
  return { nota, pendencias };
}

export function indiceManutencao(dados: DadosManutencao | undefined): ResultadoIndice {
  const pendencias: string[] = [];
  if (!ehNota(dados?.confiabilidade)) pendencias.push('manutencao.confiabilidade');
  if (!ehNota(dados?.simplicidade)) pendencias.push('manutencao.simplicidade');
  if (!ehNota(dados?.pecas)) pendencias.push('manutencao.pecas');
  if (!ehNota(dados?.maoDeObra)) pendencias.push('manutencao.maoDeObra');
  if (!ehPositivo(dados?.anunciosTotal)) pendencias.push('manutencao.anunciosTotal');
  const amostraValida =
    ehPositivo(dados?.anunciosTotal) &&
    ehNaoNegativo(dados?.anunciosRuins) &&
    dados.anunciosRuins <= dados.anunciosTotal;
  if (!amostraValida && ehPositivo(dados?.anunciosTotal))
    pendencias.push('manutencao.anunciosRuins');
  if (pendencias.length > 0 || !dados) return { pendencias };

  const { confiabilidade, simplicidade, pecas, maoDeObra, anunciosTotal, anunciosRuins } =
    dados as Required<DadosManutencao>;
  const { pesosManutencao } = PARAMETROS_NOTA;

  // M e σ vão de 0 a 1 na fórmula Mn = M·(1 − M + M·σ).
  const m =
    mediaPonderada([
      { nota: confiabilidade, peso: pesosManutencao.confiabilidade },
      { nota: simplicidade, peso: pesosManutencao.simplicidade },
      { nota: pecas, peso: pesosManutencao.pecas },
      { nota: maoDeObra, peso: pesosManutencao.maoDeObra },
    ]) / 10;
  const sigma = (anunciosTotal - anunciosRuins) / anunciosTotal;
  return { nota: 10 * m * (1 - m + m * sigma), pendencias };
}

function notaAdequacaoConcreta(dados: Required<DadosAdequacao>): number {
  const { pesosAdequacao, referenciaPotenciaCv, referenciaPortaMalasLitros } = PARAMETROS_NOTA;
  return mediaPonderada([
    { nota: dados.esforcoDiario, peso: pesosAdequacao.esforcoDiario },
    { nota: dados.tecnologia, peso: pesosAdequacao.tecnologia },
    { nota: dados.conforto, peso: pesosAdequacao.conforto },
    {
      nota: notaPorReferencia(dados.potenciaCv, referenciaPotenciaCv),
      peso: pesosAdequacao.potencia,
    },
    { nota: dados.espacoInterno, peso: pesosAdequacao.espacoInterno },
    {
      nota: notaPorReferencia(dados.portaMalasLitros, referenciaPortaMalasLitros),
      peso: pesosAdequacao.portaMalas,
    },
  ]);
}

function notaAdequacaoSubjetiva(dados: Required<DadosAdequacao>): number {
  const { pesosAdequacaoSubjetiva } = PARAMETROS_NOTA;
  return mediaPonderada([
    { nota: dados.aparencia, peso: pesosAdequacaoSubjetiva.aparencia },
    { nota: dados.desejabilidade, peso: pesosAdequacaoSubjetiva.desejabilidade },
    { nota: dados.historia, peso: pesosAdequacaoSubjetiva.historia },
    { nota: dados.conceito, peso: pesosAdequacaoSubjetiva.conceito },
  ]);
}

/** A = √(A_concreta · A_subjetiva) */
export function indiceAdequacao(dados: DadosAdequacao | undefined): ResultadoIndice {
  const pendencias: string[] = [];
  if (!ehNota(dados?.esforcoDiario)) pendencias.push('adequacao.esforcoDiario');
  if (!ehNota(dados?.tecnologia)) pendencias.push('adequacao.tecnologia');
  if (!ehNota(dados?.conforto)) pendencias.push('adequacao.conforto');
  if (!ehNota(dados?.espacoInterno)) pendencias.push('adequacao.espacoInterno');
  if (!ehPositivo(dados?.potenciaCv)) pendencias.push('adequacao.potenciaCv');
  if (!ehPositivo(dados?.portaMalasLitros)) pendencias.push('adequacao.portaMalasLitros');
  if (!ehNota(dados?.aparencia)) pendencias.push('adequacao.aparencia');
  if (!ehNota(dados?.desejabilidade)) pendencias.push('adequacao.desejabilidade');
  if (!ehNota(dados?.historia)) pendencias.push('adequacao.historia');
  if (!ehNota(dados?.conceito)) pendencias.push('adequacao.conceito');
  if (pendencias.length > 0 || !dados) return { pendencias };

  const completo = dados as Required<DadosAdequacao>;
  const nota = Math.sqrt(notaAdequacaoConcreta(completo) * notaAdequacaoSubjetiva(completo));
  return { nota, pendencias };
}

/** F = IC^0,5 · Mn^0,25 · A^0,25 */
export function combinarNotas(custo: number, manutencao: number, adequacao: number): number {
  const { pesosGeral } = PARAMETROS_NOTA;
  return (
    Math.pow(custo, pesosGeral.custo) *
    Math.pow(manutencao, pesosGeral.manutencao) *
    Math.pow(adequacao, pesosGeral.adequacao)
  );
}

/**
 * Calcula as notas de um modelo. `mercadoDaApi` (FIPE) tem prioridade sobre o que estiver
 * preenchido à mão em `dados.mercado`. Faltando qualquer dado de uma área, a nota dela fica
 * indefinida, e a nota geral só existe quando as três áreas têm nota.
 */
export function calcularNotas(
  dados: DadosNota | undefined,
  mercadoDaApi?: ReferenciaMercado,
): NotasModelo {
  const custo = indiceCusto(dados?.custo, mercadoDaApi ?? dados?.mercado);
  const manutencao = indiceManutencao(dados?.manutencao);
  const adequacao = indiceAdequacao(dados?.adequacao);

  const geral =
    custo.nota !== undefined && manutencao.nota !== undefined && adequacao.nota !== undefined
      ? combinarNotas(custo.nota, manutencao.nota, adequacao.nota)
      : undefined;

  return {
    custo: custo.nota,
    manutencao: manutencao.nota,
    adequacao: adequacao.nota,
    geral,
    pendencias: [...custo.pendencias, ...manutencao.pendencias, ...adequacao.pendencias],
  };
}

function comparar(area: AreaNota | 'geral', notaA?: number, notaB?: number): ComparacaoArea {
  if (notaA === undefined || notaB === undefined) return { area, notaA, notaB };

  const diferenca = notaA - notaB;
  const vencedor = Math.abs(diferenca) < TOLERANCIA_EMPATE ? 'empate' : diferenca > 0 ? 'a' : 'b';
  return { area, notaA, notaB, diferenca, vencedor };
}

/** Compara dois modelos na nota geral e em cada área, nessa ordem. */
export function compararNotas(a: NotasModelo, b: NotasModelo): ComparacaoArea[] {
  return [
    comparar('geral', a.geral, b.geral),
    ...AREAS_NOTA.map((area) => comparar(area, a[area], b[area])),
  ];
}

/** As seis notas mostradas na comparação, sempre na mesma ordem. */
export function calcularCriterios(
  dados: DadosNota | undefined,
  mercadoDaApi?: ReferenciaMercado,
): NotaCriterio[] {
  const { limitesPreco, limitesCombustivelMensal, referenciaDesempenhoCv } = PARAMETROS_NOTA;
  const notas = calcularNotas(dados, mercadoDaApi);
  const preco = (mercadoDaApi ?? dados?.mercado)?.preco;
  const consumoCidade = dados?.custo?.consumoCidadeKmL;
  const consumoEstrada = dados?.custo?.consumoEstradaKmL;
  const potencia = dados?.adequacao?.potenciaCv;

  return [
    { rotulo: 'Preço', nota: ehPositivo(preco) ? notaMenorMelhor(preco, limitesPreco) : undefined },
    { rotulo: 'Custo', nota: notas.custo },
    { rotulo: 'Manutenção', nota: notas.manutencao },
    {
      rotulo: 'Consumo',
      nota:
        ehPositivo(consumoCidade) && ehPositivo(consumoEstrada)
          ? notaMenorMelhor(
              custoCombustivelMensal(consumoCidade, consumoEstrada),
              limitesCombustivelMensal,
            )
          : undefined,
    },
    {
      rotulo: 'Desempenho',
      nota: ehPositivo(potencia) ? notaPorReferencia(potencia, referenciaDesempenhoCv) : undefined,
    },
    { rotulo: 'Adequação', nota: notas.adequacao },
  ];
}

/** Quem tem a maior nota fica em destaque, quem tem a menor fica apagado. Empate ou falta de dado: neutro. */
export function destaqueEntre(minha?: number, outra?: number): Destaque {
  if (minha === undefined || outra === undefined) return 'neutro';
  const diferenca = minha - outra;
  if (Math.abs(diferenca) < TOLERANCIA_EMPATE) return 'neutro';
  return diferenca > 0 ? 'destaque' : 'apagado';
}

/** Junta cada nota de um carro com o destaque dela frente ao outro carro. */
export function montarLinhasCriterios(
  minhas: NotaCriterio[],
  outras: NotaCriterio[],
): LinhaCriterio[] {
  return minhas.map((criterio, indice) => ({
    ...criterio,
    destaque: destaqueEntre(criterio.nota, outras[indice]?.nota),
  }));
}
