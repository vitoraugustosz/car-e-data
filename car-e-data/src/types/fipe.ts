export type TipoVeiculoFipe = 'cars' | 'motorcycles' | 'trucks';

/** Marca, modelo ou ano: FIPE devolve cdigo + nome. */
export interface ItemFipe {
  code: string;
  name: string;
}

export interface ReferenciaFipe {
  code: string;
  month: string;
}

export interface PrecoHistoricoFipe {
  month: string;
  price: string;
  reference: string;
}

export interface VeiculoFipe {
  brand: string;
  model: string;
  modelYear: number;
  codeFipe: string;
  fuel: string;
  price: string;
  referenceMonth: string;
  priceHistory: PrecoHistoricoFipe[];
}
