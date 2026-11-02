export interface Modelo {
  id: string;
  nome: string;
  imagem: string;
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
}
