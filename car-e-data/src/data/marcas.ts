import type { Marca } from '../types/carro';

/*
      {
        id: '',
        nome: '',
        imagem: '/modelos/.png',
        imagemHero: '/hero/.webp',
        historia:
        'texto da história aqui',
        ficha: {
          anoProducao: '',
          motorizacao: '',
          potencia: ''
          torque: '',
          carroceria: '',
          portaMalas: '',
          precoReferencia: '',
        },
      },
*/
/* OS DADOS ESTÃO ESCRITOS DESTA MANEIRA UNICAMENTE POR QUE AINDA NÃO APLICAMOS A API */

export const marcas: Marca[] = [
  {
    id: 'fiat',
    nome: 'Fiat',
    logo: '/marcas/fiat.png',
    modelos: [
      {
        id: 'fiat-palio',
        nome: 'Palio',
        imagem: '/modelos/Palio.png',
        imagemHero: '/hero/fiat-palio.webp',
        historia:
          'O Fiat Palio foi lançado no Brasil em abril de 1996 como fruto do Projeto 178, o primeiro carro mundial da marca desenvolvido para mercados emergentes, desenhado pelo estúdio italiano I.DE.A em conjunto com o Centro de Estilo da Fiat brasileira. Concebido inicialmente para suceder o Uno — que acabou permanecendo em linha devido às altas vendas —, o Palio deu origem a uma família completa com a perua Palio Weekend, o sedã Siena e a picape Strada. Ao longo de duas gerações e várias reestilizações, tornou-se um dos carros mais populares do país, liderando os emplacamentos nacionais em 2014 e tendo sua produção encerrada no final de 2017 para abrir espaço ao Fiat Argo e ao Mobi.',
        ficha: {
          anoProducao: '1996–2012 (primeira geração)',
          motorizacao: '1.0, 1.3, 1.4, 1.5, 1.6 e 1.8',
          potencia: '55 cv a 115 cv',
          torque: '8,3 kgfm a 16,8 kgfm',
          carroceria: 'Hatchback, Station Wagon (Palio Weekend), Sedan (Siena)',
          portaMalas: '280 L a 290 L (hatch)',
        },
      },
      {
        id: 'fiat-uno',
        nome: 'Uno',
        imagem: '/modelos/fiat-uno.png',
        imagemHero: '/hero/fiat-uno.avif',
        historia:
          'O Uno chegou ao Brasil em 1984, a partir de um projeto de Giorgetto Giugiaro lançado na Itália no ano anterior. Compacto, espaçoso para o tamanho e econômico, virou um dos carros mais marcantes da Fiat no país. Em 1990 ganhou a versão Mille, com motor 1.0, que se beneficiou da redução de impostos para carros populares na década seguinte. A primeira geração saiu de linha em 2013, depois de três décadas nas ruas.',
        ficha: {
          anoProducao: '1984–2013 (primeira geração no Brasil)',
          motorizacao: '1.0, 1.05, 1.3, 1.4 Turbo, 1.5 e 1.6',
          potencia: '48 cv a 118 cv',
          torque: '7,4 kgfm a 17,5 kgfm',
          carroceria: 'Hatchback',
          portaMalas: '290 L',
        },
      },
      {
        id: 'fiat-marea',
        nome: 'Marea',
        imagem: '/modelos/fiat-marea.png',
        imagemHero: '/hero/fiat-marea.jpg',
        historia: 
          'Apresentado na Europa em 1996 sobre a base da dupla Bravo e Brava para suceder o Tempra, o Fiat Marea chegou ao Brasil em 1998, fabricado em Betim (MG) nas carrocerias sedã e perua (Marea Weekend). Destacou-se no mercado nacional pelo design fluido, bom nível de equipamentos e pelos motores Fivetech de cinco cilindros e 20 válvulas — incluindo a versão esportiva 2.0 20V Turbo —, além das opções 1.8 16V e 1.6 16V introduzidas posteriormente. Apesar do desempenho e do conforto de rodagem elogiados na época, a exigência de manutenção rigorosa desses propulsores, especialmente quanto aos prazos e especificações de troca de óleo, acabou marcando a reputação do modelo no país. Sua produção no Brasil foi encerrada em 2007, dando lugar ao Fiat Linea no segmento de sedãs médios.',
        ficha: {
          anoProducao: '1996–2002 (Europa) e 1998–2007 (Brasil)',
          motorizacao: '1.6 16V, 1.8 16V, 2.0 20V, 2.0 20V Turbo e 2.4 20V (no Brasil)',
          potencia: '106 cv a 182 cv',
          torque: '15,4 kgfm a 27,0 kgfm',
          carroceria: 'Sedan e Station Wagon (Marea Weekend)',
          portaMalas: '430 L (sedã) / 500 L (Weekend)',
        },
      },
      {
        id: 'fiat-punto',
        nome: 'Punto',
        imagem: '/modelos/fiat-punto.png',
        imagemHero: '/hero/fiat-punto.webp',
        historia:
          'O Punto nasceu na Europa em 1993, para substituir o Uno. A terceira geração, o Grande Punto, chegou em 2005 com desenho de Giorgetto Giugiaro e ajudou a Fiat a sair de uma crise no mercado europeu. No Brasil, foi lançado em 2007, como modelo 2008, entre o Palio e o Stilo. Tinha as mesmas linhas e dimensões do europeu, mas mecânica diferente, acabamento interno próprio e estepe do mesmo tamanho das rodas, exigência da lei brasileira. Em 2012 ganhou o visual do Punto Evo europeu e, em janeiro de 2017, saiu de linha, após cerca de 270 mil unidades produzidas, dando lugar ao Argo.',
        ficha: {
          anoProducao: '1993–2018',
          motorizacao: '1.4 8V, 1.4 16V, 1.6 16V, 1.8 8V, 1.8 16V',
          potencia: '85 cv a 152 cv',
          torque: '12,4 kgfm a 21,1 kgfm',
          carroceria: 'Hatchback',
          portaMalas: '280 L',
        },
      },
      {
        id: 'fiat-500',
        nome: '500',
        imagem: '/modelos/fiat-500.png',
        imagemHero: '/hero/fiat-500.webp',
        historia:
          'O Fiat 500 original foi lançado na Itália em 1957, projetado por Dante Giacosa como um carro popular, compacto e acessível para motorizar o pós-guerra europeu. Tornou-se um ícone global do design e da mobilidade urbana, com sua clássica carroceria de duas portas e motor traseiro. Em 2007, a Fiat reviveu o nome com uma releitura moderna de estilo retrô, desenvolvida sob a direção de Roberto Giolito, que fez sucesso mundialmente e passou a ser comercializada no Brasil a partir de 2009, inicialmente importada da Polônia e posteriormente do México.',
        ficha: {
          anoProducao: '1957–presente',
          motorizacao: '1.4 8V Fire Evo e 1.4 16V MultiAir (no Brasil)',
          potencia: '85 cv a 107 cv',
          torque: '12,4 kgfm a 13,8 kgfm',
          carroceria: 'Hatchback',
          portaMalas: '185 L',
        },
      },
      {
        id: 'fiat-stilo',
        nome: 'Stilo',
        imagem: '/modelos/fiat-stilo.png',
        imagemHero: '/hero/fiat-stilo.webp',
        historia:
          'O Fiat Stilo foi apresentado na Europa em 2001 como um hatchback médio para suceder a dupla Bravo e Brava, ganhando também uma versão perua (Multi Wagon) em 2003. Chegou ao Brasil no final de 2002, fabricado em Betim (MG) exclusivamente na carroceria hatchback de cinco portas, destacando-se pelo pacote tecnológico e pela direção elétrica de série. Passou por uma reestilização no mercado brasileiro em 2008, quando recebeu o câmbio automatizado Dualogic, e teve sua produção encerrada em outubro de 2010 após pouco mais de 100 mil unidades feitas no país, sendo substituído pelo Bravo.',
        ficha: {
          anoProducao: '2001–2007 (Europa) e 2002–2010 (Brasil)',
          motorizacao: '1.8 8V, 1.8 16V e 2.4 20V (Abarth)',
          potencia: '103 cv a 167 cv',
          torque: '17,0 kgfm a 22,8 kgfm',
          carroceria: 'Hatchback, Station Wagon (Multi Wagon)',
          portaMalas: '380 L (hatch)',
        },
      },
    ],
  },

  {
    id: 'chevrolet',
    nome: 'Chevrolet',
    logo: '/marcas/chevrolet.png',
    modelos: [
      {
        id: 'chevrolet-meriva',
        nome: 'Meriva',
        imagem: '/modelos/opel-meriva.png',
        imagemHero: 'hero/chevrolet-meriva',
        historia:
          'A Meriva foi um monovolume compacto desenvolvido em conjunto pela General Motors do Brasil e pela alemã Opel, utilizando a plataforma do Corsa C. Lançada no mercado brasileiro em 2002 (e na Europa no ano seguinte como Opel/Vauxhall Meriva), foi fabricada em São José dos Campos (SP) e destacava-se pela modularidade interna do sistema FlexSpace, que permitia reconfigurar os bancos traseiros facilmente. Após uma década de vendas expressivas no segmento familiar, teve sua produção encerrada no Brasil em julho de 2012, marcada pela série especial Collection de 500 unidades, sendo substituída pela Chevrolet Spin.',
        ficha: {
          anoProducao: '2002–2012 (Brasil) e 2003–2017 (Europa)',
          motorizacao: '1.4 8V Econo.Flex, 1.8 8V e 1.8 16V',
          potencia: '99 cv a 122 cv',
          torque: '13,2 kgfm a 17,7 kgfm',
          carroceria: 'Monovolume (Minivan compacta)',
          portaMalas: '390 L',
        },
      },

      {
        id: 'chevrolet-corsa',
        nome: 'Corsa',
        imagem: '/modelos/opel-corsa.png',
        imagemHero: '/hero/opel-corsa.webp',
        historia:
          'Desenvolvido originalmente pela alemã Opel na Europa em 1982, o Corsa chegou ao Brasil em 1994 em sua segunda geração (Corsa B) para substituir o Chevette. Com linhas arredondadas modernas e injeção eletrônica em todas as versões, revolucionou o segmento dos carros populares no país e deu origem a uma ampla família com sedã, perua (Wagon) e picape. Em 2002 ganhou uma nova geração desenvolvida em conjunto entre Brasil e Alemanha (Corsa C), que conviveu com o modelo antigo — rebatizado de Corsa Classic — até o encerramento da produção da linha Corsa em 2012.',
        ficha: {
          anoProducao: '1994–2012 (Brasil) e 1982–presente (Europa)',
          motorizacao: '1.0 8V, 1.0 16V, 1.4 8V, 1.6 8V, 1.6 16V e 1.8 8V',
          potencia: '50 cv a 114 cv',
          torque: '7,7 kgfm a 17,7 kgfm',
          carroceria: 'Hatchback (3 e 5 portas), Sedan, Station Wagon e Picape',
          portaMalas: '260 L (hatch) / 390 L a 432 L (sedã)',
        },
      },

      {
        id: 'chevrolet-vectra',
        nome: 'Vectra',
        imagem: '/modelos/opel-vectra.png',
        imagemHero: '/hero/opel-vectra.webp',
        historia:
          'Desenvolvido originalmente pela alemã Opel na Europa em 1988 para suceder o Ascona, o Vectra chegou ao Brasil em 1993 para substituir o Monza como sedã médio-grande da marca. Em 1996 ganhou sua segunda geração no país (Vectra B), que se tornou referência em conforto, aerodinâmica e tecnologia no segmento nacional. Já em 2005 estreou a terceira geração brasileira, construída sobre a plataforma do Astra europeu e acompanhada, a partir de 2007, pela versão hatchback Vectra GT. Sua produção no Brasil foi encerrada em 2011, dando lugar ao Chevrolet Cruze.',
        ficha: {
          anoProducao: '1993–2011 (Brasil) e 1988–2008 (Europa)',
          motorizacao: '2.0 8V, 2.0 16V, 2.2 8V, 2.2 16V e 2.4 16V',
          potencia: '110 cv a 150 cv',
          torque: '17,3 kgfm a 23,7 kgfm',
          carroceria: 'Sedan, Hatchback (Vectra GT no Brasil) e Station Wagon (Europa)',
          portaMalas: '500 L a 526 L (sedã) / 345 L (Vectra GT)',
        },
      },

      {
        id: 'chevrolet-astra',
        nome: 'Astra',
        imagem: '/modelos/opel-astra.png',
        imagemHero: '/hero/chevrolet-astra.webp',
        historia:
          'Lançado originalmente na Europa pela Opel em 1991 como sucessor do Kadett, o Astra chegou ao Brasil em 1994 importado da Bélgica nas versões hatchback e perua. Em 1998, passou a ser fabricado em São Caetano do Sul (SP) já em sua segunda geração (Astra G), trazendo direção eletro-hidráulica e versões hatch e sedã. Passou por uma reestilização marcante em 2003 — que deu origem às conhecidas versões esportivas GSi e SS — e adotou motores bicombustível Flexpower em 2004. Com interior robusto e excelente relação custo-benefício, permaneceu em linha no país até agosto de 2011',
        ficha: {
          anoProducao: '1998–2011 (Brasil) e 1991–presente (Europa)',
          motorizacao: '1.8 8V, 2.0 8V e 2.0 16V',
          potencia: '110 cv a 140 cv',
          torque: '17,3 kgfm a 19,7 kgfm',
          carroceria: 'Hatchback (3 e 5 portas), Sedan, Station Wagon e Conversível (Europa)',
          portaMalas: '370 L (hatch) / 460 L (sedã)',
        },
      },
    ],
  },

  {
    id: 'volkswagen',
    nome: 'Volkswagen',
    logo: '/marcas/volkswagen.webp',
    modelos: [
      {
        id: 'volkswagen-gol',
        nome: 'Gol',
        imagem: '/modelos/gol-g2.png',
        imagemHero: '/hero/volkswagen-gol.avif',
        historia: 
          'Projetado pela engenharia da Volkswagen no Brasil para suceder o Fusca e a Brasília, o Gol foi lançado em maio de 1980, inicialmente equipado com motor 1.3 refrigerado a ar. Ao longo da década de 1980, ganhou motores refrigerados a água da família AP, deu origem a uma família completa — formada pelo sedã Voyage, pela perua Parati e pela picape Saveiro — e marcou época em 1989 com o Gol GTI, primeiro carro nacional produzido em série com injeção eletrônica. Em 1994 estreou sua segunda geração, popularmente conhecida como "Gol Bola" pelas linhas arredondadas, que passou por reestilizações importantes (G3 e G4) antes da chegada de uma nova plataforma com motores transversais em 2008 (G5). Líder de vendas no mercado brasileiro por 27 anos consecutivos e automóvel mais produzido da história do país, teve sua fabricação encerrada em dezembro de 2022 com a série especial Last Edition, abrindo espaço para o Polo Track.',
        ficha: {
          anoProducao: '1980–2022 (Brasil)',
          motorizacao: '1.0, 1.3, 1.6, 1.8 e 2.0 (AP, CHT/AE, AT e EA111)',
          potencia: '50 cv a 145 cv',
          torque: '7,8 kgfm a 18,8 kgfm',
          carroceria: 'Hatchback (2 e 4 portas)',
          portaMalas: '285 L',
        },
      },
      {
        id: 'volkswagen-fusca',
        nome: 'Fusca',
        imagem: '/modelos/volkswagen-beetle.png',
        imagemHero: '/hero/volkswagen-fusca.jpg',
        historia:
          'A produção do Fusca no Brasil começou em 1959, em São Bernardo do Campo (SP), com nacionalização progressiva das peças. Simples de consertar e resistente, tornou-se um dos carros mais vendidos do país por décadas. A fabricação foi encerrada em 1986 e o modelo voltou em 1993, por incentivo do governo federal, sendo produzido até 1996.',
        ficha: {
          anoProducao: '1959–1986 e 1993–1996',
          motorizacao: 'Boxer de 4 cilindros, refrigerado a ar',
          potencia: '36 cv a 65 cv',
          torque: '8,4 kgfm a 12,0 kgfm',
          carroceria: 'Sedã fastback de 2 portas',
          portaMalas: '140 L (dianteiro)',
        },
      },
      {
        id: 'volkswagen-fox',
        nome: 'Fox',
        imagem: '/modelos/volkswagen-fox.png',
        imagemHero: '/hero/volkswagen-fox.jpg',
        historia:
          'O Fox foi um compacto inteiramente projetado e fabricado no Brasil pela Volkswagen sobre a plataforma do Polo, lançado em 2003. Concebido inicialmente para suceder o Gol, acabou posicionado acima dele e abaixo do Polo, destacando-se pela carroceria alta que privilegiava o espaço interno. Deu origem à versão aventureira CrossFox e à perua SpaceFox, além de ter sido exportado para a Europa entre 2005 e 2011 para substituir o Lupo. Passou por duas grandes reestilizações, em 2009 (linha 2010) e em 2014 (linha 2015), e teve sua produção encerrada no Brasil em 2021.',
        ficha: {
          anoProducao: '2003–2021 (Brasil) e 2005–2011 (Europa)',
          motorizacao: '1.0 8V, 1.0 12V, 1.6 8V e 1.6 16V',
          potencia: '72 cv a 120 cv',
          torque: '9,7 kgfm a 16,8 kgfm',
          carroceria: 'Hatchback (3 e 5 portas) e Station Wagon (SpaceFox)',
          portaMalas: '260 L a 270 L',
        },
      },

      {
        id: 'volkswagen-polo',
        nome: 'Polo',
        imagem: '/modelos/volkswagen-polo.png',
        imagemHero: '/hero/volkswagen-polo.jpeg',
        historia:
          'Lançado originalmente na Alemanha em 1975 como uma versão mais acessível do Audi 50, o Polo consolidou-se como o compacto de referência da Volkswagen na Europa ao longo de seis gerações. No Brasil, após uma breve importação do modelo espanhol Polo Classic na década de 1990, passou a ser fabricado localmente em São Bernardo do Campo (SP) em 2002, em sua quarta geração, trazendo padrão de construção e acabamento superiores aos dos compactos nacionais da época, nas carrocerias hatch e sedã. Depois de sair de linha em 2014, retornou ao mercado brasileiro em 2017 em sua sexta geração sobre a plataforma modular MQB, mantendo-se como um dos principais modelos da marca no país.',
        ficha: {
          anoProducao: '1975–presente (Europa) e 2002–2014 / 2017–presente (Brasil)',
          motorizacao: '1.0, 1.0 TSI, 1.4 TSI, 1.6 e 2.0 (no Brasil)',
          potencia: '79 cv a 150 cv',
          torque: '9,7 kgfm a 25,5 kgfm',
          carroceria: 'Hatchback (3 e 5 portas), Sedan e Station Wagon (Europa)',
          portaMalas: '270 L a 300 L (hatch) / 432 L (sedã)',
        },
      },
    ],
  },

  {
    id: 'ford',
    nome: 'Ford',
    logo: '/marcas/ford.webp',
    modelos: [
      {
        id: 'ford-ka',
        nome: 'Ka',
        imagem: '/modelos/ford-ka.png',
        imagemHero: '/hero/ford-ka.webp',
        historia:
          'Lançado na Europa em 1996 e no Brasil em 1997, o Ford Ka estreou a linguagem visual New Edge, marcada por linhas arredondadas e vincos geométricos que o tornaram um ícone urbano da época. Inicialmente vendido como um subcompacto de duas portas equipado com motores Endura-E e, posteriormente, Zetec Rocam, ganhou uma segunda geração desenvolvida exclusivamente para o mercado brasileiro no final de 2007 (linha 2008), com maior espaço interno e porta-malas. Em 2014 chegou à terceira geração, projetada pela engenharia da Ford no Brasil como um compacto global de quatro portas, passando a contar também com a inédito versão sedã (Ka+). Sua produção nacional foi encerrada em janeiro de 2021, com o fechamento das fábricas da Ford no país.',
        ficha: {
          anoProducao: '1997–2021 (Brasil) e 1996–2020 (Europa)',
          motorizacao: '1.0, 1.3, 1.5 e 1.6 (no Brasil)',
          potencia: '53,5 cv a 136 cv',
          torque: '7,8 kgfm a 16,1 kgfm',
          carroceria: 'Hatchback (3 e 5 portas), Sedan (Ka+) e Conversível (StreetKa na Europa)',
          portaMalas: '186 L a 263 L (hatch) / 445 L (Ka+)',
        },
      },

      {
        id: 'ford-fiesta',
        nome: 'Fiesta',
        imagem: '/modelos/ford-fiesta.png',
        imagemHero: '/hero/ford-fiesta.jpg',
        historia:
          'Lançado na Europa em 1976 como resposta à crise do petróleo, o Fiesta tornou-se um dos modelos mais vendidos da história da Ford, somando sete gerações e mais de 20 milhões de unidades produzidas até sua despedida mundial em julho de 2023. No Brasil, estreou em 1995 importado da Espanha em sua terceira geração e passou a ser fabricado localmente em São Bernardo do Campo (SP) em 1996, já na quarta geração. Em 2002, recebeu uma geração desenvolvida especialmente para o mercado nacional e produzida em Camaçari (BA) — conhecida pelos motores Zetec Rocam e pela versão sedã —, que conviveu a partir de 2010 com o New Fiesta (sexta geração global), fabricado no Brasil entre 2013 e 2019. ',
        ficha: {
          anoProducao: '1976–2023 (Europa) e 1996–2019 (Brasil',
          motorizacao: '1.0, 1.0 Supercharger, 1.0 EcoBoost, 1.3, 1.4 16V, 1.5 e 1.6 (no Brasil)',
          potencia: '60 cv a 130 cv',
          torque: '8,2 kgfm a 17,3 kgfm',
          carroceria: 'Hatchback (3 e 5 portas), Sedan e Van (Europa)',
          portaMalas: '281 L a 305 L (hatch) / 465 L a 487 L (sedã)',
        },
      },

      {
        id: 'ford-focus',
        nome: 'Focus',
        imagem: '/modelos/ford-focus.png',
        imagemHero: '/hero/ford-focus.jpg',
        historia:
          'Lançado na Europa em 1998 como sucessor do Escort, o Ford Focus revolucionou o segmento dos médios com o design arrojado da filosofia New Edge e a suspensão traseira independente multilink Control Blade, que se tornou referência em dirigibilidade. Chegou ao Brasil no final de 2000 importado da Argentina, onde foi produzido ao longo de três gerações para abastecer o mercado sul-americano nas carrocerias hatchback e sedã (Fastback na terceira geração). Reconhecido pelo comportamento dinâmico e bom pacote tecnológico — incluindo motores Duratec com injeção direta e câmbio automatizado Powershift na última geração vendida na região —, teve sua fabricação na Argentina encerrada em maio de 2019, enquanto na Europa seguiu para a quarta geração.',
        ficha: {
          anoProducao: '1998–presente (Europa) e 2000–2019 (América do Sul)',
          motorizacao: '1.6, 1.8 e 2.0 (no Brasil)',
          potencia: '103 cv a 178 cv',
          torque: '14,8 kgfm a 22,5 kgfm',
          carroceria: 'Hatchback (3 e 5 portas), Sedan, Station Wagon e Conversível (Europa)',
          portaMalas: '316 L a 350 L (hatch) / 421 L a 526 L (sedã)',
        },
      },

      {
        id: 'ford-ecosport',
        nome: 'EcoSport',
        imagem: '/modelos/ford-ecosport.png',
        imagemHero: '/hero/ford-ecosport.jpg',
        historia:
          'Desenvolvido originalmente pela engenharia da Ford no Brasil sobre a plataforma do Fiesta e lançado em 2003, o EcoSport foi o grande responsável por popularizar e inaugurar o segmento dos SUVs compactos no país. Fabricado em Camaçari (BA), destacou-se pela posição de dirigir elevada, o estepe fixado na tampa traseira e a opção de tração integral 4WD nas versões 2.0. Em 2012 ganhou sua segunda geração, transformada em um projeto global exportado e produzido em diversos países, incluindo Europa, Índia e América do Norte. Sua fabricação no Brasil foi encerrada em janeiro de 2021 com o fechamento das plantas nacionais da montadora.',
        ficha: {
          anoProducao: '2003–2021 (Brasil) e 2003–2022 (Global)',
          motorizacao: '1.0 Supercharger, 1.5, 1.6 e 2.0 (no Brasil)',
          potencia: '95 cv a 176 cv',
          torque: '12,6 kgfm a 22,5 kgfm',
          carroceria: 'SUV / Crossover compacto de 5 portas',
          portaMalas: '296 L (1ª geração) / 362 L (2ª geração)',
        },
      },
    ],
  },
  {
    id: 'renault',
    nome: 'Renault',
    logo: '/marcas/renault.png',
    modelos: [
      {
        id: 'renault-megane',
        nome: 'Mégane',
        imagem: '/modelos/renault-megane.png',
        imagemHero: '/hero/renault-megane.webp',
        historia:
          'Lançado na Europa em 1995 como sucessor do Renault 19, o Mégane destacou-se pela segurança ao ser o primeiro familiar compacto a conquistar cinco estrelas nos testes de impacto do Euro NCAP. Chegou ao Brasil no final da década de 1990 inicialmente importado nas versões hatchback e sedã, até ganhar produção nacional em São José dos Pinhais (PR) em 2006, já em sua segunda geração. No país, fez sucesso especialmente com o sedã e com a perua Mégane Grand Tour, reconhecidos pelo conforto ao rodar, amplo espaço interno e itens diferenciados como a chave-cartão. Teve sua produção encerrada no Brasil entre 2010 e 2011 para dar lugar ao Fluence e ao Duster, enquanto na Europa seguiu por novas gerações, evoluindo posteriormente para o SUV elétrico Mégane E-Tech.',
        ficha: {
          anoProducao: '1995–presente (Europa) e 2006–2011 (Brasil)',
          motorizacao: '1.6 8V, 1.6 16V, 2.0 8V e 2.0 16V (no Brasil)',
          potencia: '90 cv a 138 cv',
          torque: '13,4 kgfm a 19,2 kgfm',
          carroceria: 'Hatchback, Sedan, Station Wagon (Grand Tour), Coupé e Conversível',
          portaMalas: '510 L a 520 L (sedã e Grand Tour)',
        },
      },

      {
        id: 'renault-sandero',
        nome: 'Sandero',
        imagem: '/modelos/renault-sandero.png',
        imagemHero: '/hero/renault-sandero.webp',
        historia:
          'Desenvolvido em conjunto pela Renault do Brasil e pela romena Dacia sobre a plataforma do Logan, o Sandero foi lançado no mercado brasileiro em dezembro de 2007 (linha 2008), antes mesmo de sua estreia na Europa. Fabricado em São José dos Pinhais (PR), conquistou o público pelo amplo espaço interno, robustez mecânica e bom custo-benefício, dando origem também à versão aventureira Stepway. Em 2014 chegou à segunda geração e, no ano seguinte, ganhou a aclamada versão esportiva Sandero R.S. 2.0 — o primeiro modelo da divisão Renault Sport desenvolvido fora da Europa, equipado com motor 2.0 aspirado de até 150 cv, câmbio manual de seis marchas de relações curtas, suspensão recalibrada e freios a disco nas quatro rodas. Sua produção no Brasil foi encerrada entre 2022 e 2024 (com o Stepway seguindo um pouco mais), dando lugar ao Kardian.',
        ficha: {
          anoProducao: '2007–2024 (Brasil) e 2008–presente (Europa, como Dacia Sandero)',
          motorizacao: '1.0 16V, 1.0 12V SCe, 1.6 8V, 1.6 16V e 2.0 16V (R.S.)',
          potencia: '76 cv a 150 cv',
          torque: '9,9 kgfm a 20,9 kgfm',
          carroceria: 'Hatchback de 5 portas',
          portaMalas: '320 L',
        },
      },

      {
        id: 'renault-clio',
        nome: 'Clio',
        imagem: '/modelos/renault-clio.png',
        imagemHero: '/hero/renault-clio.webp',
        historia:
          'Lançado na Europa em 1990 como sucessor do Renault 5, o Clio tornou-se um dos maiores sucessos da montadora francesa, vencendo duas vezes o prêmio de Carro Europeu do Ano. Chegou ao Brasil no meio da década de 1990 importado da Argentina e passou a ser fabricado em São José dos Pinhais (PR) em 1999, já em sua segunda geração, destacando-se por ser um dos primeiros compactos nacionais a oferecer airbag duplo de série — além de contar também com a versão Clio Sedan. Na Europa, a segunda geração deu origem ao radical Clio V6 Renault Sport, um hatchback com motor 3.0 V6 instalado em posição central-traseira (no lugar dos bancos de trás) e tração traseira. No mercado brasileiro, o Clio recebeu reestilizações e assumiu o papel de modelo de entrada da marca até ter sua produção encerrada em 2016, dando lugar ao Kwid.',
        ficha: {
          anoProducao: '1990–presente (Europa) e 1999–2016 (Brasil)',
          motorizacao: '1.0 8V, 1.0 16V, 1.6 8V e 1.6 16V (no Brasil); 3.0 V6 (Clio V6 na Europa)',
          potencia: '59 cv a 115 cv (no Brasil); até 255 cv (Clio V6)',
          torque: '8,3 kgfm a 16,0 kgfm (no Brasil); 30,6 kgfm (Clio V6)',
          carroceria: 'Hatchback (3 e 5 portas), Sedan e Station Wagon (Europa)',
          portaMalas: '255 L (hatch) / 510 L (sedã)',
        },
      },

      {
        id: 'renault-laguna',
        nome: 'Laguna',
        imagem: '/modelos/renault-laguna.png',
        imagemHero: '/hero/renault-laguna.webp',
        historia:
          'Lançado na França no final de 1993 para suceder o Renault 21, o Laguna destacou-se no segmento de familiares médios-grandes pelo design fluido, conforto e inovação tecnológica. Em 2001, sua segunda geração entrou para a história como o primeiro automóvel a conquistar a pontuação máxima de cinco estrelas nos testes de impacto do Euro NCAP, além de popularizar o sistema de partida por cartão (Keyless). No Brasil, foi comercializado por importação oficial entre meados da década de 1990 e o início dos anos 2000, nas carrocerias liftback e perua (Nevada/Grand Tour), equipado principalmente com motores 2.0 e 3.0 V6. Na Europa, seguiu até a terceira geração, sendo substituído em 2015 pelo Renault Talisman.',
        ficha: {
          anoProducao: '1993–2015 (Europa)',
          motorizacao:
            '2.0 8V, 2.0 16V e 3.0 V6 (no Brasil); 1.6, 1.8, 2.0, 2.2, 3.0 V6 e 3.5 V6 (Europa)',
          potencia: '115 cv a 210 cv (no Brasil)',
          torque: '17,1 kgfm a 27,2 kgfm (no Brasil)',
          carroceria: 'Liftback de 5 portas, Station Wagon (Nevada / Grand Tour) e Coupé',
          portaMalas: '430 L a 450 L (liftback) / 520 L (Nevada)',
        },
      },

      {
        id: 'renault-scenic',
        nome: 'Scènic',
        imagem: '/modelos/renault-scenic.png',
        ficha: {
          anoProducao: '1996–presente (Europa) e 1999–2010 (Brasil)',
          motorizacao: '1.6 16V e 2.0 8V / 2.0 16V (no Brasil)',
          potencia: '110 cv a 138 cv',
          torque: '15,1 kgfm a 19,2 kgfm',
          carroceria: 'Monovolume (Minivan média de 5 portas)',
          portaMalas: '410 L',
        },
      },

      {
        id: 'renault-logan',
        nome: 'Logan',
        imagem: '/modelos/renault-logan.png',
        imagemHero: '/hero/renault-logan.webp',
        historia:
          'Desenvolvido em conjunto pela Renault e pela subsidiária romena Dacia como um projeto de baixo custo voltado a mercados emergentes, o Logan estreou na Europa em 2004 e chegou ao Brasil em 2007, fabricado em São José dos Pinhais (PR). Conquistou o público brasileiro e os motoristas profissionais pelo amplo espaço interno, porta-malas generoso de 510 litros e mecânica robusta. Em 2013 (linha 2014) ganhou sua segunda geração no país, com visual renovado e interior mais refinado, permanecendo em produção nacional até o final de 2024.',
        ficha: {
          anoProducao: '2004–presente (Europa, como Dacia Logan) e 2007–2024 (Brasil)',
          motorizacao: '1.0 16V, 1.0 12V SCe, 1.6 8V e 1.6 16V (no Brasil)',
          potencia: '76 cv a 118 cv',
          torque: '9,9 kgfm a 16,0 kgfm',
          carroceria: 'Sedan, Station Wagon (Logan MCV) e Picape (Europa)',
          portaMalas: '510 L',
        },
      },
    ],
  },
  {
    id: 'peugeot',
    nome: 'Peugeot',
    logo: '/marcas/peugeot.png',
    modelos: [
      {
        id: 'peugeot-206',
        nome: '206',
        imagem: '/modelos/peugeot-206.png',
        imagemHero: '/hero/peugeot-206.webp',
        historia:
          'Lançado na França em 1998 como sucessor do 205, o Peugeot 206 tornou-se o modelo mais vendido da história da fabricante francesa, superando a marca de 8 milhões de unidades produzidas. Destacou-se pelo design moderno e pelas conquistas no Campeonato Mundial de Rali (WRC), onde conquistou três títulos consecutivos de construtores entre 2000 e 2002. No Brasil, chegou inicialmente importado em 1999 e inaugurou a fábrica de Porto Real (RJ) em 2001, sendo oferecido nas carrocerias hatchback (3 e 5 portas), perua (206 SW) e no conversível de teto rígido retrátil 206 CC. Saiu de linha no país no final de 2009 após dar origem à reestilização vendida localmente como Peugeot 207.',
        ficha: {
          anoProducao: '1998–2012 (Europa) e 2001–2009 (Brasil)',
          motorizacao:
            '1.0 16V, 1.4 8V, 1.6 8V e 1.6 16V (no Brasil); 1.1, 1.4, 1.6, 2.0 16V e Diesel HDi (Europa)',
          potencia: '70 cv a 113 cv (no Brasil); até 177 cv (206 RC na Europa)',
          torque: '9,5 kgfm a 15,5 kgfm (no Brasil)',
          carroceria:
            'Hatchback (3 e 5 portas), Station Wagon (206 SW), Coupé Cabriolet (206 CC) e Sedan (mercados específicos)',
          portaMalas: '245 L (hatch) / 313 L (206 SW)',
        },
      },

      {
        id: 'peugeot-307',
        nome: '307',
        imagem: '/modelos/peugeot-307.png',
        imagemHero: '/hero/peugeot-307.webp',
        historia:
          'Lançado na Europa em 2001 como sucessor do Peugeot 306, o 307 destacou-se pela carroceria mais alta e pelo amplo espaço interno, conquistando o título de Carro Europeu do Ano em 2002. No Brasil, chegou inicialmente importado da França em 2002 na versão hatchback e, a partir de 2004, passou a ser fabricado na Argentina para abastecer o mercado sul-americano — onde também ganhou as carrocerias perua (307 SW), sedã (307 Sedan) e o conversível de teto rígido retrátil 307 CC. Passou por uma reestilização na linha 2007 e teve sua produção encerrada na região em 2012, sendo substituído pelo Peugeot 308.',
        ficha: {
          anoProducao: '2001–2008 (Europa) e 2004–2012 (América do Sul)',
          motorizacao: '1.6 16V e 2.0 16V (no Brasil); 1.4, 1.6, 2.0 e Diesel HDi (Europa)',
          potencia: '110 cv a 151 cv (no Brasil)',
          torque: '15,0 kgfm a 21,7 kgfm (no Brasil)',
          carroceria: 'Hatchback (3 e 5 portas), Sedan, Station Wagon (SW) e Coupé Cabriolet (CC)',
          portaMalas: '341 L a 420 L (hatch) / 506 L (sedã) / 520 L (SW)',
        },
      },

      {
        id: 'peugeot-207',
        nome: '207',
        imagem: '/modelos/peugeot-207.png',
        imagemHero: '/hero/peugeot-207.jpg',
        historia:
          'Lançado na Europa em 2006 como uma geração inteiramente nova para suceder o 206, o Peugeot 207 europeu destacou-se pelo porte maior, interior mais refinado e bom desempenho em segurança. No Brasil e no Mercosul, porém, a Peugeot adotou uma estratégia diferente em 2008: em vez de trazer o projeto europeu, aplicou a dianteira e o painel inspirados no 207 sobre a base mecânica e a carroceria do 206, comercializando-o localmente como 207 Brasil (e como 206+ na Europa). Fabricado em Porto Real (RJ), deu origem também ao sedã 207 Passion, à perua 207 SW e à picape Hoggar, permanecendo em produção no país até 2014.',
        ficha: {
          anoProducao: '2006–2014 (Europa) e 2008–2014 (Brasil)',
          motorizacao: '1.4 8V e 1.6 16V (no Brasil); 1.4, 1.6, 1.6 THP e Diesel HDi (Europa)',
          potencia: '80 cv a 113 cv (no Brasil)',
          torque: '12,8 kgfm a 15,5 kgfm (no Brasil)',
          carroceria:
            'Hatchback (3 e 5 portas), Sedan (Passion), Station Wagon (SW), Coupé Cabriolet (CC na Europa) e Picape (Hoggar)',
          portaMalas: '245 L (hatch) / 420 L (Passion) / 313 L (SW)',
        },
      },

      {
        id: 'peugeot-106',
        nome: '106',
        codigoFipe: '024028-1',

        imagem: '/modelos/peugeot-106.png',
        imagemHero: '/hero/peugeot-106.webp',
        historia:
          'Lançado na França em setembro de 1991 como modelo de entrada da marca, o Peugeot 106 compartilhou sua base mecânica com o Citroën AX e destacou-se pela leveza, agilidade e economia de combustível. Inicialmente vendido com carroceria de três portas, ganhou a opção de cinco portas em 1992 e passou por uma reestilização profunda em 1996, passando a dividir plataforma e componentes com o Citroën Saxo. No Brasil, foi comercializado por importação oficial durante a década de 1990 — tornando-se muito conhecido nas versões 1.0 como Kid, Soleil e Selection —, enquanto na Europa também ganhou fama pelas versões esportivas Rallye, XSi e GTi/S16. Sua produção mundial foi encerrada em julho de 2003, após mais de 2,7 milhões de unidades fabricadas.',
        ficha: {
          anoProducao: '1991–2003 (Europa)',
          motorizacao: '1.0 e 1.4 (no Brasil); 1.0, 1.1, 1.3, 1.4, 1.6 e Diesel (Europa)',
          potencia: '50 cv a 75 cv (no Brasil); até 120 cv (GTi/S16 na Europa)',
          torque: '7,5 kgfm a 11,4 kgfm (no Brasil)',
          carroceria: 'Hatchback (3 e 5 portas)',
          portaMalas: '215 L',
        },
      },
    ],
  },
  {
    id: 'citroen',
    nome: 'Citroën',
    logo: '/marcas/citroen.png',
    modelos: [
      {
        id: 'citroen-c3',
        nome: 'C3',
        imagem: '/modelos/citroen-c3.png',
        imagemHero: '/hero/citroen-c3.webp',
        historia:
          'Lançado na Europa em 2002 para substituir o Saxo, o Citroën C3 destacou-se pelo teto elevado em formato de arco, bom aproveitamento do espaço interno e estilo inspirado no clássico 2CV. No Brasil, passou a ser fabricado em Porto Real (RJ) em 2003, tornando-se o primeiro compacto nacional equipado de série com direção elétrica e consolidando o crescimento da marca no país. Em 2012 chegou à segunda geração brasileira, marcada pelo para-brisa panorâmico Zenith, permanecendo em produção até 2021. Em 2022 estreou a terceira geração no mercado nacional, desenvolvida como um hatchback compacto com atitude de SUV e posição de dirigir elevada.',
        ficha: {
          anoProducao: '2002–presente (Europa) e 2003–presente (Brasil)',
          motorizacao:
            '1.0, 1.2, 1.4 8V, 1.5 8V, 1.6 16V e 1.0 Turbo (no Brasil); 1.1, 1.2, 1.4, 1.6 e Diesel HDi (Europa)',
          potencia: '71 cv a 130 cv (no Brasil)',
          torque: '10,0 kgfm a 20,4 kgfm (no Brasil)',
          carroceria: 'Hatchback de 5 portas e Conversível (C3 Pluriel na Europa)',
          portaMalas: '300 L a 315 L',
        },
      },

      {
        id: 'citroen-c4',
        nome: 'C4',
        imagem: '/modelos/citroen-c4.png',
        imagemHero: '/hero/citroen-c4.webp',
        historia:
          'Lançado na Europa em 2004 como sucessor do Xsara, o Citroën C4 destacou-se pelo design aerodinâmico e pelo interior inovador, com painel digital translúcido no centro e volante de cubo fixo. No Brasil, a família estreou com o sedã C4 Pallas (fabricado na Argentina a partir de 2007), acompanhado pelas minivans C4 Picasso e Grand C4 Picasso importadas da Espanha, pelo cupê esportivo C4 VTR e pelo hatchback C4 Hatch, lançado em 2009. Em 2013, o sedã foi sucedido pelo C4 Lounge, também produzido na Argentina com motorização turbo THP, permanecendo em linha na região até 2020, enquanto na Europa o modelo evoluiu para uma terceira geração em formato crossover.',
        ficha: {
          anoProducao: '2004–presente (Europa) e 2007–2020 (América do Sul)',
          motorizacao:
            '1.6 16V, 2.0 16V e 1.6 THP (no Brasil); 1.2, 1.4, 1.6, 2.0 e Diesel HDi (Europa)',
          potencia: '110 cv a 173 cv (no Brasil)',
          torque: '15,0 kgfm a 24,5 kgfm (no Brasil)',
          carroceria:
            'Hatchback (3 e 5 portas), Sedan (Pallas e Lounge), Monovolume (Picasso / Grand Picasso) e Crossover',
          portaMalas: '320 L (hatch) / 580 L (Pallas) / 450 L (Lounge)',
        },
      },

      {
        id: 'citroen-xsara-picasso',
        nome: 'Xsara Picasso',
        imagem: '/modelos/citroen-xsara-picasso.png',
        imagemHero: '/hero/citroen-xsara-picasso.webp',
        historia:
          'Lançado na Europa no final de 1999 (linha 2000) sobre a plataforma do Citroën Xsara, o Xsara Picasso destacou-se pelo design monovolume arredondado, amplo espaço interno, assoalho traseiro plano e três bancos traseiros individuais removíveis. No Brasil, inaugurou a linha de montagem da fábrica da PSA Peugeot Citroën em Porto Real (RJ) no início de 2001, tornando-se um dos maiores sucessos do segmento de minivans familiares no país. Ganhou reestilização visual e opção de câmbio automático ao longo da década, mantendo-se em produção no mercado brasileiro até 2012, quando deu lugar ao C3 Picasso e ao Aircross.',
        ficha: {
          anoProducao: '1999–2010 (Europa) e 2001–2012 (Brasil)',
          motorizacao: '1.6 16V e 2.0 16V (no Brasil); 1.6, 1.8, 2.0 e Diesel HDi (Europa)',
          potencia: '110 cv a 138 cv (no Brasil)',
          torque: '15,0 kgfm a 20,0 kgfm (no Brasil)',
          carroceria: 'Monovolume (Minivan média de 5 portas)',
          portaMalas: '550 L',
        },
      },

      {
        id: 'citroen-c3-picasso',
        nome: 'C3 Picasso',
        imagem: '/modelos/citroen-c3-picasso.png',
        imagemHero: '/hero/citroen-c3-picasso.webp',
        historia:
          'Apresentado no Salão de Paris de 2008 e lançado na Europa em 2009 como um monovolume compacto derivado da plataforma do Citroën C3, o C3 Picasso destacou-se pela ampla área envidraçada, teto elevado e modularidade interna. No Brasil, passou a ser fabricado em Porto Real (RJ) em 2011 para complementar a linha da variante aventureira C3 Aircross, compartilhando a mesma base mecânica e o acabamento voltado ao uso familiar urbano. Permaneceu em produção no mercado brasileiro até 2015, quando a Citroën encerrou a versão urbana para concentrar as vendas na reestilização do Aircross.',
        ficha: {
          anoProducao: '2009–2017 (Europa) e 2011–2015 (Brasil)',
          motorizacao: '1.5 8V e 1.6 16V (no Brasil); 1.4, 1.6 e Diesel HDi (Europa)',
          potencia: '89 cv a 122 cv (no Brasil)',
          torque: '13,5 kgfm a 16,4 kgfm (no Brasil)',
          carroceria: 'Monovolume (Minivan compacta de 5 portas)',
          portaMalas: '403 L',
        },
      },

      {
        id: 'citroen-xsara',
        nome: 'Xsara',
        imagem: '/modelos/citroen-xsara.png',
        imagemHero: '/hero/citroen-xsara.webp',
        historia:
          'Lançado na Europa em 1997 como sucessor do ZX, o Citroën Xsara compartilhou sua plataforma com o Peugeot 306 e destacou-se pelo conforto ao rodar, boa estabilidade e eixo traseiro autodirecional passivo. Foi oferecido nas carrocerias hatchback de cinco portas, perua (Break) e cupê de três portas — esta última consagrada no Campeonato Mundial de Rali (WRC) com o Xsara WRC pilotado por Sébastien Loeb. No Brasil, chegou importado no final da década de 1990 em versões como GLX, Exclusive e a esportiva VTS (equipada com motor 2.0 16V de 167 cv), permanecendo no mercado nacional até o início dos anos 2000, quando deu lugar ao C4.',
        ficha: {
          anoProducao: '1997–2006 (Europa)',
          motorizacao:
            '1.6 16V, 1.8 16V e 2.0 16V (no Brasil); 1.4, 1.6, 1.8, 2.0 e Diesel HDi (Europa)',
          potencia: '110 cv a 167 cv (no Brasil)',
          torque: '15,0 kgfm a 20,1 kgfm (no Brasil)',
          carroceria: 'Coupé, Hatchback 5 portas, Station Wagon (Break)',
          portaMalas: '408 L (hatch) / 517 L (Break)',
        },
      },
    ],
  },
];
