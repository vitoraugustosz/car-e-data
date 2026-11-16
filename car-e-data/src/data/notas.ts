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
    },
  },
*/

export const dadosNotaPorModelo: Record<string, DadosNota> = {
  'peugeot-307': {
    custo: { manutencaoPreventivaAnual: 1696, manutencaoReparoAnual: 307 },
    adequacao: { portaMalasLitros: 341 },
  },
};
