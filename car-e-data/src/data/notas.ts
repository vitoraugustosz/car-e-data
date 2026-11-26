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

  'fiat-marea': {
      mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
      custo: {
        consumoCidadeKmL: 7.8, // 2.0 20V Fivetech (manual), gasolina
        consumoEstradaKmL: 11.2,
        manutencaoPreventivaAnual: 2200, // 
        manutencaoReparoAnual: 750, // 
        maiorReparoPlausivel: 8000, //  ex.: retífica do motor Fivetech 5 cilindros ou troca de correias com remoção do motor
      },
      manutencao: {
        confiabilidade: 5.0, //  (motor Fivetech exige rigor absoluto com óleo e arrefecimento)
        simplicidade: 4.5, // cofre muito apertado e manutenção complexa (troca de correia exige ferramental específico)
        pecas: 5.5, // componentes específicos do motor 5 cilindros, lataria e acabamento são caros e mais escassos
        maoDeObra: 5.5, // requer oficina especializada na linha Fivetech
        anunciosTotal: 10,
        anunciosRuins: 6,
      },
      adequacao: {
        esforcoDiario: 7.5, // direção hidráulica bem calibrada e ótimo desempenho, embora embreagem seja mais firme
        tecnologia: 6.5, // freios a disco nas 4 rodas e opções de ABS, airbags, ar digital e computador de bordo
        conforto: 8.5, // excelente isolamento acústico, suspensão independente nas 4 rodas e rodar suave
        espacoInterno: 7.5, // bom conforto dianteiro, mas entre-eixos de 2,54 m limita o espaço traseiro
        potenciaCv: 142, // 2.0 20V Fivetech (gasolina)
        portaMalasLitros: 430, // sedã (500 L na perua Weekend)
        aparencia: 8,
        desejabilidade: 7.0, // 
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

  'volkswagen-gol': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 10.2, // 1.6 AP Mi (2ª geração, manual), gasolina
      consumoEstradaKmL: 13.6,
      manutencaoPreventivaAnual: 1150, // 
      manutencaoReparoAnual: 320, // 
      maiorReparoPlausivel: 3600, //  ex.: retífica do motor AP ou revisão do câmbio e trambulador
    },
    manutencao: {
      confiabilidade: 8.5, // (motor AP e câmbio muito robustos; atenção a trincas no túnel em unidades judiadas)
      simplicidade: 9.0,
      pecas: 9.5, // enorme oferta de peças mecânicas, de lataria e acabamento
      maoDeObra: 9.5,
      anunciosTotal: 10,
      anunciosRuins: 3,
    },
    adequacao: {
      esforcoDiario: 7.0, // engates precisos e agilidade urbana, embora muitas unidades não tenham direção hidráulica
      tecnologia: 4.0,
      conforto: 6.0, // ergonomia datada (pedais deslocados) e suspensão firme
      espacoInterno: 6.5,
      potenciaCv: 92, // 1.6 AP Mi (gasolina)
      portaMalasLitros: 285,
      aparencia: 7,
      desejabilidade: 8.5, // 
      historia: 10,
      conceito: 8,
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

  'ford-ka': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 11.4, // 1.0 8V Zetec Rocam Flex (2ª geração), gasolina
      consumoEstradaKmL: 14.6,
      manutencaoPreventivaAnual: 1150, // [estimado]
      manutencaoReparoAnual: 350, // [estimado]
      maiorReparoPlausivel: 3800, // [estimado] ex.: retífica do motor por superaquecimento (válvula termostática)
    },
    manutencao: {
      confiabilidade: 7.5, // nota da equipe, 0 a 10 (corrente de comando durável, mas arrefecimento exige atenção)
      simplicidade: 8.5,
      pecas: 9.0,
      maoDeObra: 9.0,
      anunciosTotal: 10,
      anunciosRuins: 4,
    },
    adequacao: {
      esforcoDiario: 7.0, // muito ágil e fácil de estacionar, embora versões básicas não tenham direção hidráulica
      tecnologia: 4.5,
      conforto: 6.0,
      espacoInterno: 5.0, // homologado para 4 ocupantes e banco traseiro compacto
      potenciaCv: 69, // 1.0 8V Zetec Rocam Flex (gasolina)
      portaMalasLitros: 263,
      aparencia: 8,
      desejabilidade: 7.5, // [estimado]
      historia: 9,
      conceito: 9,
    },
  },

  'ford-fiesta': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.8, // 1.6 8V Zetec Rocam Flex (manual), gasolina
      consumoEstradaKmL: 13.0,
      manutencaoPreventivaAnual: 1250, // [estimado]
      manutencaoReparoAnual: 380, // [estimado]
      maiorReparoPlausivel: 4200, // [estimado] ex.: retífica do motor por superaquecimento (válvula termostática)
    },
    manutencao: {
      confiabilidade: 7.5, // nota da equipe, 0 a 10 (corrente de comando robusta, mas arrefecimento pede cuidado)
      simplicidade: 8.5,
      pecas: 9.0,
      maoDeObra: 9.0,
      anunciosTotal: 10,
      anunciosRuins: 3,
    },
    adequacao: {
      esforcoDiario: 7.5, // bom comportamento dinâmico e direção hidráulica precisa
      tecnologia: 5.0,
      conforto: 7.0,
      espacoInterno: 6.5,
      potenciaCv: 101, // 1.6 8V Zetec Rocam Flex (gasolina)
      portaMalasLitros: 305, // hatch (487 L no sedã)
      aparencia: 7,
      desejabilidade: 8.0, // [estimado]
      historia: 8,
      conceito: 7,
    },
  },

  'ford-focus': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 8.7, // 2.0 16V Duratec Flex (Mk2, manual), gasolina
      consumoEstradaKmL: 12.3,
      manutencaoPreventivaAnual: 1700, // [estimado]
      manutencaoReparoAnual: 500, // [estimado]
      maiorReparoPlausivel: 6000, // [estimado] ex.: revisão completa da suspensão traseira multilink ou câmbio automático/Powershift
    },
    manutencao: {
      confiabilidade: 8.0, // nota da equipe, 0 a 10 (motor Duratec com corrente de comando muito durável; evitar Powershift nos Mk3)
      simplicidade: 6.5, // suspensão independente multilink e eletrônica embarcada mais complexas
      pecas: 7.5, // mecânica compartilhada, porém componentes de suspensão e acabamento têm custo de médio
      maoDeObra: 8.0,
      anunciosTotal: 10,
      anunciosRuins: 3,
    },
    adequacao: {
      esforcoDiario: 8.0, // direção eletro-hidráulica precisa e excelente dirigibilidade
      tecnologia: 7.0, // partida por botão, ar digital dual-zone, controle de tração/estabilidade nas versões topo
      conforto: 8.5, // referência na categoria pelo acerto da suspensão multilink
      espacoInterno: 8.0,
      potenciaCv: 143, // 2.0 16V Duratec Flex (gasolina)
      portaMalasLitros: 328, // hatch (526 L no sedã)
      aparencia: 8,
      desejabilidade: 8.5, // [estimado]
      historia: 7,
      conceito: 8,
    },
  },

  'ford-ecosport': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.2, // 1.6 8V Zetec Rocam Flex (1ª geração, manual), gasolina
      consumoEstradaKmL: 11.8,
      manutencaoPreventivaAnual: 1400, // [estimado]
      manutencaoReparoAnual: 420, // [estimado]
      maiorReparoPlausivel: 4800, // [estimado] ex.: retífica do motor por superaquecimento ou revisão de suspensão
    },
    manutencao: {
      confiabilidade: 7.5, // nota da equipe, 0 a 10 (mecânica Zetec Rocam robusta, mas arrefecimento pede atenção)
      simplicidade: 8.0,
      pecas: 8.5, // mecânica compartilhada com Fiesta, porém itens externos específicos são mais caros
      maoDeObra: 9.0,
      anunciosTotal: 10,
      anunciosRuins: 3,
    },
    adequacao: {
      esforcoDiario: 7.5, // posição elevada, boa visibilidade e altura livre do solo para pisos ruins
      tecnologia: 5.0,
      conforto: 7.0, // absorve bem buracos, mas isolamento acústico e acabamento são simples
      espacoInterno: 7.0,
      potenciaCv: 101, // 1.6 8V Zetec Rocam Flex (gasolina)
      portaMalasLitros: 296, // 1ª geração (362 L na 2ª geração)
      aparencia: 7,
      desejabilidade: 8.5, // [estimado]
      historia: 7,
      conceito: 7,
    },
  },

  'renault-megane': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.5, // 1.6 16V Hi-Flex (2ª geração, manual), gasolina
      consumoEstradaKmL: 13.0,
      manutencaoPreventivaAnual: 1550, // [estimado]
      manutencaoReparoAnual: 480, // [estimado]
      maiorReparoPlausivel: 5500, // [estimado] ex.: retífica do motor K4M ou reparo no câmbio automático AL4
    },
    manutencao: {
      confiabilidade: 7.0, // nota da equipe, 0 a 10 (motor K4M durável na versão manual, mas eletrônica e bobinas pedem atenção)
      simplicidade: 6.5, // cofre apertado, cartão-chave e arquitetura elétrica mais complexa
      pecas: 7.5, // mecânica K4M compartilhada, porém lataria e acabamento têm custo mais alto
      maoDeObra: 7.5,
      anunciosTotal: 10,
      anunciosRuins: 2,
    },
    adequacao: {
      esforcoDiario: 8.0, // direção elétrica leve e excelente conforto de rodagem
      tecnologia: 7.0, // cartão-chave, partida por botão, piloto automático e computador de bordo
      conforto: 8.5, // referência em maciez de suspensão e isolamento acústico na faixa de preço
      espacoInterno: 8.0,
      potenciaCv: 110, // 1.6 16V Hi-Flex (gasolina)
      portaMalasLitros: 520, // sedã (também 520 L na perua Grand Tour)
      aparencia: 9,
      desejabilidade: 7.5, // [estimado]
      historia: 7,
      conceito: 7,
    },
  },

  'renault-sandero': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 10.2, // 1.6 8V Hi-Torque Flex (manual), gasolina
      consumoEstradaKmL: 13.2,
      manutencaoPreventivaAnual: 1250, // [estimado]
      manutencaoReparoAnual: 350, // [estimado]
      maiorReparoPlausivel: 4000, // [estimado] ex.: retífica do motor K7M ou reparo no câmbio
    },
    manutencao: {
      confiabilidade: 8.5, // nota da equipe, 0 a 10 (mecânica K7M e suspensão muito robustas)
      simplicidade: 8.5,
      pecas: 9.0, // ampla disponibilidade e compartilhamento com Logan/Duster
      maoDeObra: 9.0,
      anunciosTotal: 10,
      anunciosRuins: 2,
    },
    adequacao: {
      esforcoDiario: 7.5, // suspensão resistente para pisos irregulares e boa visibilidade
      tecnologia: 5.0, // central Media Nav nas versões mais equipadas, mas projeto simples
      conforto: 6.5, // bom acerto de rodagem, porém acabamento simples e isolamento acústico modesto
      espacoInterno: 8.0, // referência de amplitude entre os hatches compactos
      potenciaCv: 95, // 1.6 8V Hi-Torque Flex (gasolina)
      portaMalasLitros: 320,
      aparencia: 6,
      desejabilidade: 8.0, // [estimado]
      historia: 7,
      conceito: 6,
    },
  },

  'renault-clio': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 13.0, // 1.0 16V Hi-Flex (D4D, manual), gasolina
      consumoEstradaKmL: 16.0,
      manutencaoPreventivaAnual: 1150, // [estimado]
      manutencaoReparoAnual: 350, // [estimado]
      maiorReparoPlausivel: 3800, // [estimado] ex.: retífica do motor D4D ou reparo na caixa de direção
    },
    manutencao: {
      confiabilidade: 8.0, // nota da equipe, 0 a 10 (motor D4D econômico e durável, embora exija cuidado com correia dentada)
      simplicidade: 8.0,
      pecas: 8.5, // mecânica amplamente difundida, acabamento/lataria de versões mais antigas um pouco mais caros
      maoDeObra: 8.5,
      anunciosTotal: 10,
      anunciosRuins: 2,
    },
    adequacao: {
      esforcoDiario: 7.0, // leve e ágil na cidade, mas versões de entrada costumam não ter direção hidráulica
      tecnologia: 4.5, // versões mais antigas traziam airbag duplo de série; nos mais novos (Campus/Expression) ficou mais simples
      conforto: 6.5, // suspensão macia para um compacto de entrada
      espacoInterno: 6.0,
      potenciaCv: 76, // 1.0 16V Hi-Flex (gasolina)
      portaMalasLitros: 255,
      aparencia: 9,
      desejabilidade: 7.5, // [estimado]
      historia: 9,
      conceito: 9,
    },
  },

  'renault-laguna': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 8.2, // 2.0 16V (F4R, Laguna II), gasolina
      consumoEstradaKmL: 11.8,
      manutencaoPreventivaAnual: 2100, // [estimado]
      manutencaoReparoAnual: 700, // [estimado]
      maiorReparoPlausivel: 7500, // [estimado] ex.: reparo no câmbio automático DP0/AL4 ou retífica do motor
    },
    manutencao: {
      confiabilidade: 5.5, // nota da equipe, 0 a 10 (motor F4R resistente, mas eletrônica e câmbio automático exigem muita atenção)
      simplicidade: 5.0, // arquitetura elétrica complexa e cofre apertado
      pecas: 4.5, // peças mecânicas parcialmente compartilhadas, porém lataria, acabamento e módulos são escassos
      maoDeObra: 6.0, // requer oficina especializada em franceses mais antigos
      anunciosTotal: 10,
      anunciosRuins: 4,
    },
    adequacao: {
      esforcoDiario: 8.0, // rodar muito suave e direção leve, apesar do porte de sedã médio-grande
      tecnologia: 7.5, // cartão-chave, ar digital dual-zone, ESP, sensor de pressão dos pneus e 6 airbags
      conforto: 9.0, // padrão europeu de isolamento acústico, suspensão e ergonomia
      espacoInterno: 8.5,
      potenciaCv: 138, // 2.0 16V F4R (gasolina)
      portaMalasLitros: 430, // Laguna II liftback (450 L no Laguna I)
      aparencia: 7,
      desejabilidade: 5.5, // [estimado]
      historia: 8,
      conceito: 8,
    },
  },

  'renault-logan': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 10.4, // 1.6 8V Hi-Torque Flex (1ª geração, manual), gasolina
      consumoEstradaKmL: 13.5,
      manutencaoPreventivaAnual: 1250, // [estimado]
      manutencaoReparoAnual: 350, // [estimado]
      maiorReparoPlausivel: 4000, // [estimado] ex.: retífica do motor K7M ou reparo no câmbio
    },
    manutencao: {
      confiabilidade: 8.5, // nota da equipe, 0 a 10 (mecânica K7M e suspensão extremamente robustas)
      simplicidade: 8.5,
      pecas: 9.0, // ampla oferta e compartilhamento direto com Sandero/Duster
      maoDeObra: 9.0,
      anunciosTotal: 10,
      anunciosRuins: 3,
    },
    adequacao: {
      esforcoDiario: 7.5, // direção leve nas versões equipadas, boa visibilidade e suspensão valente
      tecnologia: 5.0, // central Media Nav nas versões mais recentes, mas projeto focado em simplicidade
      conforto: 6.5, // suspensões absorvem bem irregularidades, porém acabamento simples e isolamento acústico modesto
      espacoInterno: 8.5, // referência de espaço para pernas no banco traseiro entre os compactos
      potenciaCv: 95, // 1.6 8V Hi-Torque Flex (gasolina)
      portaMalasLitros: 510,
      aparencia: 4,
      desejabilidade: 8.0, // [estimado]
      historia: 7,
      conceito: 6,
    },
  },

  'citroen-c3': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 10.6, // 1.4 8V Flex (TU3JP, 1ª geração, manual), gasolina
      consumoEstradaKmL: 14.0,
      manutencaoPreventivaAnual: 1350, // [estimado]
      manutencaoReparoAnual: 400, // [estimado]
      maiorReparoPlausivel: 4500, // [estimado] ex.: junta do cabeçote/arrefecimento do motor TU3 ou reparo na direção elétrica
    },
    manutencao: {
      confiabilidade: 7.0, // nota da equipe, 0 a 10 (atenção ao sistema de arrefecimento e eletroventilador)
      simplicidade: 7.5,
      pecas: 8.5, // mecânica PSA amplamente compartilhada, porém lataria e acabamento são mais caros
      maoDeObra: 8.5,
      anunciosTotal: 10,
      anunciosRuins: 3,
    },
    adequacao: {
      esforcoDiario: 8.0, // direção elétrica muito leve de série e excelente agilidade urbana
      tecnologia: 6.0, // direção elétrica progressiva, computador de bordo e versões Exclusive com ar digital/airbags
      conforto: 7.5, // boa ergonomia e posição de dirigir elevada, embora suspensão dianteira bata seco em buracos
      espacoInterno: 6.5,
      potenciaCv: 80, // 1.4 8V Flex (gasolina)
      portaMalasLitros: 305,
      aparencia: 7,
      desejabilidade: 7.5, // [estimado]
      historia: 9,
      conceito: 9,
    },
  },

  'citroen-c4': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.4, // 1.6 16V Flex (Hatch, manual), gasolina
      consumoEstradaKmL: 12.8,
      manutencaoPreventivaAnual: 1600, // [estimado]
      manutencaoReparoAnual: 500, // [estimado]
      maiorReparoPlausivel: 6000, // [estimado] ex.: reparo no câmbio automático AL4 ou retífica do motor
    },
    manutencao: {
      confiabilidade: 7.0, // nota da equipe, 0 a 10 (motor TU5JP4 durável na versão manual; evitar automático AL4)
      simplicidade: 6.5, // eletrônica embarcada complexa (volante de cubo fixo, sensores) e cofre apertado
      pecas: 7.5, // mecânica PSA compartilhada, porém lataria e acabamento específico são caros
      maoDeObra: 7.5,
      anunciosTotal: 10,
      anunciosRuins: 3,
    },
    adequacao: {
      esforcoDiario: 8.0, // direção eletro-hidráulica leve e boa ergonomia
      tecnologia: 7.5, // painel digital central, volante de cubo fixo, piloto automático e limitador de velocidade de série
      conforto: 8.5, // ótimo isolamento acústico e estabilidade (embora suspensão traseira bata seco em buracos)
      espacoInterno: 8.0,
      potenciaCv: 110, // 1.6 16V Flex (gasolina)
      portaMalasLitros: 320, // hatch (580 L no sedã Pallas)
      aparencia: 10,
      desejabilidade: 7.0, // [estimado]
      historia: 7,
      conceito: 7,
    },
  },

  'citroen-xsara-picasso': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.2, // 1.6 16V Flex (manual), gasolina
      consumoEstradaKmL: 12.5,
      manutencaoPreventivaAnual: 1550, // [estimado]
      manutencaoReparoAnual: 480, // [estimado]
      maiorReparoPlausivel: 5500, // [estimado] ex.: revisão do eixo traseiro (barra de torção) ou câmbio automático AL4 (nas 2.0)
    },
    manutencao: {
      confiabilidade: 7.5, // nota da equipe, 0 a 10 (motor 1.6 TU5JP4 manual é muito robusto; evitar 2.0 automática AL4)
      simplicidade: 6.5, // cofre apertado, eixo traseiro com barra de torção e arquitetura multiplexada
      pecas: 7.5, // mecânica compartilhada com linha PSA, porém lataria e acabamento interno são mais escassos
      maoDeObra: 7.5,
      anunciosTotal: 10,
      anunciosRuins: 4,
    },
    adequacao: {
      esforcoDiario: 8.0, // posição de dirigir elevada, ótima visibilidade e alavanca de câmbio bem posicionada no painel
      tecnologia: 6.5, // painel digital central, computador de bordo e ar-condicionado com saída traseira nas versões topo
      conforto: 8.5, // suspensão macia, bancos individuais amplos e excelente rodagem em viagem
      espacoInterno: 9.0, // assoalho traseiro plano e três assentos individuais moduláveis
      potenciaCv: 110, // 1.6 16V Flex (gasolina)
      portaMalasLitros: 550,
      aparencia: 6,
      desejabilidade: 7.0, // [estimado]
      historia: 7,
      conceito: 7,
    },
  },

  'citroen-c3-picasso': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.8, // 1.6 16V Flex (TU5JP4/EC5, manual), gasolina
      consumoEstradaKmL: 13.0,
      manutencaoPreventivaAnual: 1450, // [estimado]
      manutencaoReparoAnual: 430, // [estimado]
      maiorReparoPlausivel: 5200, // [estimado] ex.: reparo no câmbio automático AL4/AT8 (nas versões AT) ou retífica do motor
    },
    manutencao: {
      confiabilidade: 7.5, // nota da equipe, 0 a 10 (motor 1.6 manual é muito robusto; evitar câmbio automático de 4 marchas)
      simplicidade: 7.0, // mecânica compartilhada, mas cofre compacto e eletrônica embarcada exigem atenção
      pecas: 7.5, // mecânica PSA farta e acessível, porém lataria, para-brisa panorâmico e acabamento são caros
      maoDeObra: 8.0,
      anunciosTotal: 10,
      anunciosRuins: 4,
    },
    adequacao: {
      esforcoDiario: 8.0, // direção elétrica leve, posição elevada e ótima visibilidade com para-brisa tripartido
      tecnologia: 6.5, // direção elétrica, computador de bordo e versões Exclusive com ar digital, sensor de chuva/luz e airbags
      conforto: 7.5, // boa ergonomia e posição de dirigir, mas suspensão firme transmite imperfeições
      espacoInterno: 8.0, // excelente aproveitamento vertical e bom espaço traseiro para uma minivan compacta
      potenciaCv: 110, // 1.6 16V Flex (gasolina; 115 cv no EC5 a partir de 2013)
      portaMalasLitros: 403,
      aparencia: 6,
      desejabilidade: 7.0, // [estimado]
      historia: 7,
      conceito: 7,
    },
  },

  'citroen-xsara': {
    mercado: { preco: 0, depreciacaoAnual: 0 }, // a API da FIPE substitui este bloco
    custo: {
      consumoCidadeKmL: 9.8, // 1.6 16V (TU5JP4, fase II, manual), gasolina
      consumoEstradaKmL: 13.4,
      manutencaoPreventivaAnual: 1450, // [estimado]
      manutencaoReparoAnual: 450, // [estimado]
      maiorReparoPlausivel: 5000, // [estimado] ex.: revisão do eixo traseiro autodirecional ou câmbio automático AL4 (nas 2.0)
    },
    manutencao: {
      confiabilidade: 7.5, // nota da equipe, 0 a 10 (motor 1.6 TU5JP4 robusto na versão manual; atenção ao eixo traseiro)
      simplicidade: 6.5, // eixo traseiro com barra de torção/autodirecional e cofre apertado
      pecas: 7.0, // mecânica compartilhada com linha PSA, porém lataria e acabamento já são escassos
      maoDeObra: 7.5,
      anunciosTotal: 10,
      anunciosRuins: 4,
    },
    adequacao: {
      esforcoDiario: 7.5, // direção hidráulica bem calibrada e boa agilidade urbana
      tecnologia: 6.0, // computador de bordo, airbags e freios a disco nas 4 rodas nas versões mais completas
      conforto: 8.0, // ótimo compromisso entre maciez e estabilidade graças ao eixo traseiro autodirecional
      espacoInterno: 7.5,
      potenciaCv: 110, // 1.6 16V TU5JP4 (gasolina)
      portaMalasLitros: 408, // hatch (517 L na perua Break)
      aparencia: 6,
      desejabilidade: 7.0, // [estimado]
      historia: 8,
      conceito: 8,
    },
  },
};
