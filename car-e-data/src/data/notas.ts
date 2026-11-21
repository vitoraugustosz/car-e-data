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

  'peugeot-207': {
  mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
  custo: {
    consumoCidadeKmL: 10.6, // 1.4 flex, gasolina
    consumoEstradaKmL: 13.7,
    manutencaoPreventivaAnual: 1500, // [estimado]
    manutencaoReparoAnual: 450, // [estimado]
    maiorReparoPlausivel: 5000, // [estimado] ex.: junta do cabeçote ou eixo traseiro
  },
  manutencao: {
    confiabilidade: 4.5, // nota da equipe, 0 a 10
    simplicidade: 5.5,
    pecas: 6,
    maoDeObra: 6.5,
    anunciosTotal: 10, 
    anunciosRuins: 2, 
  },
  adequacao: {
    esforcoDiario: 7.5,
    tecnologia: 5.5,
    conforto: 8.5,
    espacoInterno: 6.5,
    potenciaCv: 80, // gasolina
    portaMalasLitros: 270,
    aparencia: 7, 
    desejabilidade: 9, // [estimado]
    historia: 6, 
    conceito: 6, 
  },
},

'peugeot-206': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 10.5, // 1.4 8V flex, gasolina
      consumoEstradaKmL: 13.8,
      manutencaoPreventivaAnual: 1450, // [estimado]
      manutencaoReparoAnual: 480, // [estimado]
      maiorReparoPlausivel: 5000, // [estimado] ex.: junta do cabeçote ou eixo traseiro
    },
    manutencao: {
      confiabilidade: 4.5, // nota da equipe, 0 a 10
      simplicidade: 5.5,
      pecas: 6.5,
      maoDeObra: 6.5,
      anunciosTotal: 10,
      anunciosRuins: 3,
    },
    adequacao: {
      esforcoDiario: 7.5,
      tecnologia: 5.0,
      conforto: 8.0,
      espacoInterno: 6.0,
      potenciaCv: 80, // 1.4 8V flex (gasolina)
      portaMalasLitros: 245,
      aparencia: 7,
      desejabilidade: 7.5, 
      historia: 8,
      conceito: 9,
    },
  },

'peugeot-106': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 12.5, // 1.0 8V, gasolina
      consumoEstradaKmL: 16.5,
      manutencaoPreventivaAnual: 1100, // [estimado]
      manutencaoReparoAnual: 400, // [estimado]
      maiorReparoPlausivel: 3500, // [estimado] ex.: retífica do motor ou eixo traseiro
    },
    manutencao: {
      confiabilidade: 6.5, // nota da equipe, 0 a 10
      simplicidade: 8.0,
      pecas: 4.5, // mecânica compartilhada, mas acabamento e lataria escassos
      maoDeObra: 6.5,
      anunciosTotal: 10,
      anunciosRuins: 6,
    },
    adequacao: {
      esforcoDiario: 5.5, // maioria sem direção hidráulica ou ar-condicionado
      tecnologia: 3.0,
      conforto: 6.0,
      espacoInterno: 4.5,
      potenciaCv: 50, // 1.0 8V (gasolina)
      portaMalasLitros: 215,
      aparencia: 6,
      desejabilidade: 5.5, // [estimado]
      historia: 9,
      conceito: 9,
    },
  },

  'fiat-palio': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 11.2, // 1.0 Fire Flex, gasolina
      consumoEstradaKmL: 14.5,
      manutencaoPreventivaAnual: 1200, // [estimado]
      manutencaoReparoAnual: 350, // [estimado]
      maiorReparoPlausivel: 3800, // [estimado] ex.: retífica do motor Fire
    },
    manutencao: {
      confiabilidade: 8.0, // nota da equipe, 0 a 10
      simplicidade: 8.5,
      pecas: 9.5,
      maoDeObra: 9.0,
      anunciosTotal: 10,
      anunciosRuins: 3,
    },
    adequacao: {
      esforcoDiario: 7.0,
      tecnologia: 4.5,
      conforto: 6.5,
      espacoInterno: 6.5,
      potenciaCv: 73, // 1.0 Fire Flex (gasolina)
      portaMalasLitros: 290,
      aparencia: 5,
      desejabilidade: 7.5, // [estimado]
      historia: 10,
      conceito: 7,
    },
  },

  'fiat-uno': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 12.4, // 1.0 Fire Economy Flex, gasolina
      consumoEstradaKmL: 15.6,
      manutencaoPreventivaAnual: 1050, // [estimado]
      manutencaoReparoAnual: 300, // [estimado]
      maiorReparoPlausivel: 3500, // [estimado] ex.: retífica do motor Fire
    },
    manutencao: {
      confiabilidade: 8.5, // nota da equipe, 0 a 10
      simplicidade: 9.5,
      pecas: 9.5,
      maoDeObra: 9.5,
      anunciosTotal: 10,
      anunciosRuins: 3,
    },
    adequacao: {
      esforcoDiario: 6.0, // versões básicas sem direção assistida ou ar-condicionado
      tecnologia: 3.5,
      conforto: 5.5,
      espacoInterno: 6.0,
      potenciaCv: 65, // 1.0 Fire Economy Flex (gasolina)
      portaMalasLitros: 290,
      aparencia: 6,
      desejabilidade: 8.0, // [estimado]
      historia: 10,
      conceito: 10,
    },
  },

  'fiat-punto': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 10.4, // 1.4 Fire Flex, gasolina
      consumoEstradaKmL: 13.3,
      manutencaoPreventivaAnual: 1400, // [estimado]
      manutencaoReparoAnual: 400, // [estimado]
      maiorReparoPlausivel: 4500, // [estimado] ex.: retífica do motor ou reparo no câmbio Dualogic
    },
    manutencao: {
      confiabilidade: 7.5, // nota da equipe, 0 a 10
      simplicidade: 7.0,
      pecas: 8.5, // mecânica compartilhada, mas lataria e acabamento mais caros
      maoDeObra: 8.5,
      anunciosTotal: 10,
      anunciosRuins: 2,
    },
    adequacao: {
      esforcoDiario: 7.5,
      tecnologia: 6.0,
      conforto: 7.5,
      espacoInterno: 7.0,
      potenciaCv: 85, // 1.4 Fire Flex (gasolina)
      portaMalasLitros: 280,
      aparencia: 8,
      desejabilidade: 7.5, // [estimado]
      historia: 7,
      conceito: 7,
    },
  },

  'fiat-500': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 11.8, // 1.4 8V Fire Evo Flex (Cult), gasolina
      consumoEstradaKmL: 13.9,
      manutencaoPreventivaAnual: 1450, // [estimado]
      manutencaoReparoAnual: 420, // [estimado]
      maiorReparoPlausivel: 5000, // [estimado] ex.: reparo no câmbio Dualogic ou suspensão dianteira
    },
    manutencao: {
      confiabilidade: 7.5, // nota da equipe, 0 a 10 (versão manual)
      simplicidade: 7.0,
      pecas: 6.5, // mecânica Fire acessível, mas lataria e acabamento importados são caros
      maoDeObra: 8.0,
      anunciosTotal: 10,
      anunciosRuins: 1,
    },
    adequacao: {
      esforcoDiario: 8.0, // direção elétrica leve e facilidade para estacionar
      tecnologia: 6.5, // controle de estabilidade (ESP) e assistente de rampa de série
      conforto: 7.0, // suspensão firme
      espacoInterno: 4.5, // quatro lugares, banco traseiro bem apertado
      potenciaCv: 85, // 1.4 8V Fire Evo Flex (gasolina)
      portaMalasLitros: 185,
      aparencia: 10,
      desejabilidade: 7.5, // [estimado]
      historia: 10,
      conceito: 10,
    },
  },

  'fiat-stilo': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.2, // 1.8 8V Flex (manual), gasolina
      consumoEstradaKmL: 12.8,
      manutencaoPreventivaAnual: 1650, // [estimado]
      manutencaoReparoAnual: 480, // [estimado]
      maiorReparoPlausivel: 5500, // [estimado] ex.: câmbio Dualogic, teto Sky Window ou direção elétrica
    },
    manutencao: {
      confiabilidade: 6.5, // nota da equipe, 0 a 10 (motor 1.8 robusto, mas eletrônica e teto exigem atenção)
      simplicidade: 6.0,
      pecas: 7.0, // mecânica compartilhada, porém lataria e acabamento específicos são caros
      maoDeObra: 7.5,
      anunciosTotal: 10,
      anunciosRuins: 2,
    },
    adequacao: {
      esforcoDiario: 8.0, // direção elétrica Dual Drive com modo City
      tecnologia: 7.0, // computador de bordo, piloto automático, opções de ar digital e Sky Window
      conforto: 8.0,
      espacoInterno: 8.0,
      potenciaCv: 112, // 1.8 8V Flex (gasolina)
      portaMalasLitros: 380,
      aparencia: 8,
      desejabilidade: 7.5, // [estimado]
      historia: 6,
      conceito: 8,
    },
  },

  'chevrolet-meriva': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.0, // 1.8 8V Flexpower (manual), gasolina
      consumoEstradaKmL: 12.2,
      manutencaoPreventivaAnual: 1450, // [estimado]
      manutencaoReparoAnual: 400, // [estimado]
      maiorReparoPlausivel: 4800, // [estimado] ex.: retífica do motor Família I ou reparo no câmbio Easytronic
    },
    manutencao: {
      confiabilidade: 8.0, // nota da equipe, 0 a 10 (versão manual; Easytronic exige atenção)
      simplicidade: 7.5,
      pecas: 8.5, // mecânica Família I amplamente compartilhada, acabamento específico mais caro
      maoDeObra: 8.5,
      anunciosTotal: 10,
      anunciosRuins: 2,
    },
    adequacao: {
      esforcoDiario: 7.5, // boa visibilidade e posição elevada, direção hidráulica
      tecnologia: 5.0,
      conforto: 7.5,
      espacoInterno: 8.5, // modularidade FlexSpace e bom espaço traseiro
      potenciaCv: 112, // 1.8 8V Flexpower (gasolina)
      portaMalasLitros: 390,
      aparencia: 6,
      desejabilidade: 7.0, // [estimado]
      historia: 7,
      conceito: 6,
    },
  },

  'chevrolet-corsa': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 10.8, // 1.4 8V Econo.Flex (Corsa C), gasolina
      consumoEstradaKmL: 13.8,
      manutencaoPreventivaAnual: 1200, // [estimado]
      manutencaoReparoAnual: 350, // [estimado]
      maiorReparoPlausivel: 3800, // [estimado] ex.: retífica do motor Família I
    },
    manutencao: {
      confiabilidade: 8.5, // nota da equipe, 0 a 10
      simplicidade: 8.5,
      pecas: 9.5,
      maoDeObra: 9.5,
      anunciosTotal: 10,
      anunciosRuins: 3,
    },
    adequacao: {
      esforcoDiario: 7.0,
      tecnologia: 4.5,
      conforto: 6.5,
      espacoInterno: 6.5,
      potenciaCv: 99, // 1.4 8V Econo.Flex (gasolina)
      portaMalasLitros: 260,
      aparencia: 8,
      desejabilidade: 8.0, // [estimado]
      historia: 9,
      conceito: 8,
    },
  },

  'chevrolet-vectra': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 8.6, // 2.0 8V Flexpower (manual), gasolina
      consumoEstradaKmL: 12.1,
      manutencaoPreventivaAnual: 1650, // [estimado]
      manutencaoReparoAnual: 480, // [estimado]
      maiorReparoPlausivel: 5500, // [estimado] ex.: retífica do motor Família II ou câmbio automático
    },
    manutencao: {
      confiabilidade: 8.0, // nota da equipe, 0 a 10 (mecânica Família II muito robusta)
      simplicidade: 7.0,
      pecas: 8.0, // mecânica abundante, mas acabamento e lataria têm custo de sedã médio
      maoDeObra: 8.5,
      anunciosTotal: 10,
      anunciosRuins: 5,
    },
    adequacao: {
      esforcoDiario: 7.5, // bom conforto ao rodar, mas porte exige mais espaço para manobras
      tecnologia: 6.5, // ar digital, computador de bordo, piloto automático e opções de teto/airbags
      conforto: 8.5,
      espacoInterno: 8.0,
      potenciaCv: 133, // 2.0 8V Flexpower (gasolina)
      portaMalasLitros: 526, // geração C (2006–2011)
      aparencia: 10,
      desejabilidade: 8.0, // [estimado]
      historia: 8,
      conceito: 10,
    },
  },

  'chevrolet-astra': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 8.8, // 2.0 8V Flexpower (manual), gasolina
      consumoEstradaKmL: 12.4,
      manutencaoPreventivaAnual: 1550, // [estimado]
      manutencaoReparoAnual: 450, // [estimado]
      maiorReparoPlausivel: 5000, // [estimado] ex.: retífica do motor Família II ou câmbio automático
    },
    manutencao: {
      confiabilidade: 8.5, // nota da equipe, 0 a 10 (mecânica Família II muito resistente)
      simplicidade: 7.5,
      pecas: 8.5, // mecânica farta e acessível, acabamento/lataria intermediários
      maoDeObra: 9.0,
      anunciosTotal: 10,
      anunciosRuins: 4,
    },
    adequacao: {
      esforcoDiario: 7.5, // direção eletro-hidráulica nas versões mais novas e boa agilidade urbana
      tecnologia: 6.0, // computador de bordo e opções de ar digital, piloto automático e airbags
      conforto: 8.0,
      espacoInterno: 7.5,
      potenciaCv: 133, // 2.0 8V Flexpower (gasolina)
      portaMalasLitros: 370, // hatch (460 L no sedã)
      aparencia: 9,
      desejabilidade: 8.5, // [estimado]
      historia: 8,
      conceito: 10,
    },
  },

  'volkswagen-fusca': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.0, // 1600 carburação simples/dupla (Fusca clássico), gasolina
      consumoEstradaKmL: 12.5,
      manutencaoPreventivaAnual: 1100, // [estimado] trocas de óleo frequentes e regulagens
      manutencaoReparoAnual: 450, // [estimado]
      maiorReparoPlausivel: 4200, // [estimado] ex.: retífica completa do motor boxer a ar ou funilaria estrutural
    },
    manutencao: {
      confiabilidade: 7.0, // nota da equipe, 0 a 10 (não deixa na mão, mas pede ajustes periódicos)
      simplicidade: 9.5, // mecânica extremamente simples, refrigerada a ar
      pecas: 9.0, // enorme oferta de peças paralelas e de reposição
      maoDeObra: 9.0,
      anunciosTotal: 10,
      anunciosRuins: 7,
    },
    adequacao: {
      esforcoDiario: 4.5, // direção mecânica pesada, pedal duro, sem ar-condicionado ou assistências
      tecnologia: 1.5,
      conforto: 4.5, // ruído interno elevado, suspensão rígida e ergonomia antiga
      espacoInterno: 5.5,
      potenciaCv: 54, // 1600 (gasolina)
      portaMalasLitros: 140, // dianteiro (há ainda o vão atrás do banco traseiro)
      aparencia: 7,
      desejabilidade: 8.5, // [estimado]
      historia: 10,
      conceito: 10,
    },
  },

  'volkswagen-fox': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.8, // 1.6 8V Total Flex (manual), gasolina
      consumoEstradaKmL: 12.8,
      manutencaoPreventivaAnual: 1300, // [estimado]
      manutencaoReparoAnual: 380, // [estimado]
      maiorReparoPlausivel: 4200, // [estimado] ex.: retífica do motor EA111 ou reparo no câmbio I-Motion
    },
    manutencao: {
      confiabilidade: 7.5, // nota da equipe, 0 a 10 (câmbio manual MQ200 excelente; motor EA111 pede atenção ao óleo/arrefecimento)
      simplicidade: 8.0,
      pecas: 9.0,
      maoDeObra: 9.0,
      anunciosTotal: 10,
      anunciosRuins: 2,
    },
    adequacao: {
      esforcoDiario: 7.5, // posição de dirigir elevada, boa visibilidade e direção leve
      tecnologia: 5.5,
      conforto: 6.5, // suspensão mais firme
      espacoInterno: 7.5, // bom aproveitamento vertical pelo teto alto
      potenciaCv: 101, // 1.6 8V Total Flex (gasolina)
      portaMalasLitros: 260, // com banco traseiro na posição padrão
      aparencia: 6,
      desejabilidade: 8.0, // [estimado]
      historia: 6,
      conceito: 7,
    },
  },

  'volkswagen-polo': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.8, // 1.6 8V Total Flex (PQ24, manual), gasolina
      consumoEstradaKmL: 13.2,
      manutencaoPreventivaAnual: 1400, // [estimado]
      manutencaoReparoAnual: 400, // [estimado]
      maiorReparoPlausivel: 4500, // [estimado] ex.: retífica do motor EA111 ou bomba da direção eletro-hidráulica
    },
    manutencao: {
      confiabilidade: 8.0, // nota da equipe, 0 a 10 (construção sólida e câmbio MQ200; EA111 pede atenção ao óleo)
      simplicidade: 7.5,
      pecas: 8.5, // mecânica compartilhada, mas acabamento e lataria são mais caros que os de Gol/Fox
      maoDeObra: 9.0,
      anunciosTotal: 10,
      anunciosRuins: 2,
    },
    adequacao: {
      esforcoDiario: 8.0, // direção eletro-hidráulica leve, engates precisos e boa ergonomia
      tecnologia: 6.5, // computador de bordo, opções de ar digital Climatronic, ABS e airbags
      conforto: 7.5, // bom isolamento acústico e acerto de suspensão equilibrado
      espacoInterno: 7.0,
      potenciaCv: 101, // 1.6 8V Total Flex (gasolina)
      portaMalasLitros: 270, // hatch (432 L no sedã)
      aparencia: 7,
      desejabilidade: 8.5, // [estimado]
      historia: 7,
      conceito: 7,
    },
  },

  

};
