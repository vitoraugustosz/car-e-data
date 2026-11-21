import type { DadosNota } from '../types/nota';

/*
  Entradas das notas de cada modelo, pelo id do modelo em marcas.ts.
  Só entra aqui o que a pesquisa do guia comprova: dado ausente não é inventado, e a nota
  da área fica "—" até o campo ser preenchido (as pendências aparecem em calcularNotas).

  Modelo novo, para copiar:

  'marca-modelo': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 0,
      consumoEstradaKmL: 0,
      manutencaoPreventivaAnual: 0, // CMP, R$/ano
      manutencaoReparoAnual: 0, // CR, R$/ano
      maiorReparoPlausivel: 0, // R$
    },
    manutencao: {
      confiabilidade: 0, // notas de 0 a 10, sendo 10 a melhor
      simplicidade: 0,
      pecas: 0,
      maoDeObra: 0,
      anunciosTotal: 0,
      anunciosRuins: 0,
    },
    adequacao: {
      esforcoDiario: 0,
      tecnologia: 0,
      conforto: 0,
      espacoInterno: 0,
      potenciaCv: 0,
      portaMalasLitros: 0,
      aparencia: 0, // subjetivas, de 0 a 10
      desejabilidade: 0,
      historia: 0,
      conceito: 0,
    },
  },
*/

export const dadosNotaPorModelo: Record<string, DadosNota> = {
  /*
    EXEMPLO COMPLETO (todos os campos preenchidos). Os valores marcados com [inventado] não
    vieram de pesquisa e servem só para mostrar como a nota é montada. Troque pelos reais.
    Os outros (1696, 307 e 341) já estavam neste arquivo.
  */

  'peugeot-307': {
    mercado: { preco: 18_500, depreciacaoAnual: 0.07 }, // [inventado] a API da FIPE substitui
    custo: {
      consumoCidadeKmL: 9, // [inventado]
      consumoEstradaKmL: 12.5, // [inventado]
      manutencaoPreventivaAnual: 1696,
      manutencaoReparoAnual: 307,
      maiorReparoPlausivel: 6000, // [inventado] ex.: refazer o câmbio automático
    },
    manutencao: {
      confiabilidade: 5.5, // [inventado] notas da equipe, 0 a 10
      simplicidade: 5, // [inventado] elétrica e eletrônica complicadas
      pecas: 6.5, // [inventado]
      maoDeObra: 6, // [inventado]
      anunciosTotal: 80, // [inventado] anúncios olhados em OLX, Marketplace e Webmotors
      anunciosRuins: 22, // [inventado] dos 80, quantos estão claramente mal cuidados
    },
    adequacao: {
      esforcoDiario: 7, // [inventado]
      tecnologia: 5.5, // [inventado]
      conforto: 7.5, // [inventado]
      espacoInterno: 8, // [inventado]
      potenciaCv: 110, // [inventado]
      portaMalasLitros: 341,
      aparencia: 7.5, // [inventado] 
      desejabilidade: 6, // [inventado]
      historia: 6.5, // [inventado]
      conceito: 7, // [inventado]
    },
  },
};
