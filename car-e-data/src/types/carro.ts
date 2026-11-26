export interface Versao {
  id: string;
  nome: string;
}

export interface FichaTecnica {
  anoProducao?: string;
  motorizacao?: string;
  potencia?: string;
  torque?: string;
  carroceria?: string;
  portaMalas?: string;
  precoReferencia?: string;
}

export interface Modelo {
  id: string;
  nome: string;
  codigoFipe?: string;
  anoFipe?: string;
  imagem: string;
  imagemHero?: string;
  historia?: string;
  ficha?: FichaTecnica;
  versoes?: Versao[];
}

export interface Marca {
  id: string;
  nome: string;
  logo: string;
  modelos: Modelo[];
}

export interface ItemMenu {
  rotulo: string;
  caminho: string;
  comBusca?: boolean;
}
