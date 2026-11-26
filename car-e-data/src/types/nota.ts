/*

Notas geradas até o momento com base no modelo matemático desenvolvido no meu documento abaixo, se tiver interesse:

https://docs.google.com/document/d/1ZvL9fC0pYDKZtVOtNT2M4BRR7YGTXI9sDzwSaggLD18/edit?usp=sharing
Lógica existe, falta aplicação e consumo da API 
*/

/** Áreas que recebem nota própria, além da nota geral. */
export type AreaNota = 'custo' | 'manutencao' | 'adequacao';

/**
 * Referência de mercado do modelo. Virá da API da FIPE; até lá é preenchida à mão.
 * `depreciacaoAnual` é uma fração por ano (0,06 = 6% ao ano) e nunca negativa.
 */
export interface ReferenciaMercado {
  preco: number;
  depreciacaoAnual: number;
}

/** Entradas do índice de custo. Valores em reais; consumo em km/l. */
export interface DadosCusto {
  consumoCidadeKmL?: number;
  consumoEstradaKmL?: number;
  /** CMP: manutenção preventiva e obrigatória, em R$ por ano. */
  manutencaoPreventivaAnual?: number; // TODO
  /** CR: reparos de problemas comuns do modelo, em R$ por ano. */
  manutencaoReparoAnual?: number;
  /** Maior reparo plausível do modelo, em R$ (entra no capital inicial). */
  maiorReparoPlausivel?: number;
}

/** Entradas do índice de manutenção. As notas vão de 0 a 10, sendo 10 a melhor. */
export interface DadosManutencao {
  /** Tr: confiabilidade. */
  confiabilidade?: number;
  /** O: 10 = sistema simples de trabalhar (complexidade baixa). */
  simplicidade?: number;
  /** Pe: disponibilidade e preço das peças. */
  pecas?: number;
  /** Mo: disponibilidade e preço da mão de obra. */
  maoDeObra?: number;
  /** N_total: anúncios do modelo na amostra de mercado. */
  anunciosTotal?: number;
  /** N_ruim: anúncios claramente mal cuidados dentro da amostra. */
  anunciosRuins?: number;
}

/** Entradas do índice de adequação: parte concreta e parte subjetiva. Notas de 0 a 10, sendo 10 a melhor. */
export interface DadosAdequacao {
  /** τ: esforço diário. 10 = carro fácil de usar no dia a dia. */
  esforcoDiario?: number;
  /** β: modernidade e tecnologia. */
  tecnologia?: number;
  /** ξ: conforto. */
  conforto?: number;
  /** L: espaço interno. */
  espacoInterno?: number;
  potenciaCv?: number;
  portaMalasLitros?: number;
  /** Ap: aparência. Nota da equipe, de 0 a 10. */
  aparencia?: number;
  /** d: desejabilidade, o quanto o modelo é cobiçado. Nota da equipe, de 0 a 10. */
  desejabilidade?: number;
  /** h: peso da história do modelo. Nota da equipe, de 0 a 10 (não é o texto de `Modelo.historia`). */
  historia?: number;
  /** ψ: conceito, a proposta do carro. Nota da equipe, de 0 a 10. */
  conceito?: number;
}

export interface DadosNota {
  versoes?: string;
  mercado?: ReferenciaMercado;
  custo?: DadosCusto;
  manutencao?: DadosManutencao;
  adequacao?: DadosAdequacao;
}

/**
 * Notas de 0 a 10. Uma nota fica `undefined` quando falta algum dado para calculá-la;
 * `pendencias` lista os campos que faltam, no formato `area.campo`.
 */
export interface NotasModelo {
  custo?: number;
  manutencao?: number;
  adequacao?: number;
  geral?: number;
  pendencias: string[];
}

export type Vencedor = 'a' | 'b' | 'empate';

export interface ComparacaoArea {
  area: AreaNota | 'geral';
  notaA?: number;
  notaB?: number;
  /** notaA − notaB. Só existe quando as duas notas existem. */
  diferenca?: number;
  vencedor?: Vencedor;
}

/** Nota de um critério mostrado na comparação. `nota` fica `undefined` quando faltam dados. */
export interface NotaCriterio {
  rotulo: string;
  nota?: number;
}

/** Como a nota aparece no card: a maior em destaque, a menor apagada, ou normal (empate ou sem dado). */
export type Destaque = 'destaque' | 'apagado' | 'neutro';

export interface LinhaCriterio extends NotaCriterio {
  destaque: Destaque;
}

/** Preço e depreciação vindos da FIPE, indexados pelo id do modelo. */
export type MercadosPorModelo = Record<string, ReferenciaMercado | undefined>;
