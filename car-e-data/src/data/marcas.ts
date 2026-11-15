import type { Marca } from '../types/carro';

/*
      {
        id: '',
        nome: '',
        imagem: '/modelos/.png',
        imagemHero: '/hero/.webp',
        historia:
        '',
        ficha: {
          anoProducao: '',
          motorizacao: '',
          carroceria: '',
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
          '',
        ficha: {
          anoProducao: '1996–2012 (primeira geração)',
          carroceria: 'Hatchback, Station Wagon (Palio Weekend), Sedan (Siena)',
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
          carroceria: 'Hatchback',
        },
      },
      { id: 'fiat-marea', nome: 'Marea', imagem: '/modelos/fiat-marea.png' },
      {
        id: 'fiat-punto',
        nome: 'Punto',
        imagem: '/modelos/fiat-punto.png',
        imagemHero: '/hero/fiat-punto.webp',
        ficha: {

        },
      },
      {
        id: 'fiat-500',
        nome: '500',
        imagem: '/modelos/fiat-500.png',
        imagemHero: '/hero/fiat-500.webp',
        ficha: {
        },
      },
      {
        id: 'fiat-stilo',
        nome: 'Stilo',
        imagem: '/modelos/fiat-stilo.png',
        imagemHero: '/hero/fiat-stilo.webp',
        ficha: {
        },
      },
    ],
  },
  {
    id: 'chevrolet',
    nome: 'Chevrolet',
    logo: '/marcas/chevrolet.png',
    modelos: [
      { id: 'chevrolet-meriva', nome: 'Meriva', imagem: '/modelos/opel-meriva.png' },
      { id: 'chevrolet-corsa', nome: 'Corsa', imagem: '/modelos/opel-corsa.png',  imagemHero: '/hero/opel-corsa.webp' },
      { id: 'chevrolet-vectra', nome: 'Vectra', imagem: '/modelos/opel-vectra.png', imagemHero: '/hero/opel-vectra.webp' },
      { id: 'chevrolet-astra', nome: 'Astra', imagem: '/modelos/opel-astra.png' },
    ],
  },
  {
    id: 'volkswagen',
    nome: 'Volkswagen',
    logo: '/marcas/volkswagen.webp',
    modelos: [
      { id: 'volkswagen-gol', nome: 'Gol', imagem: '/modelos/gol-g2.png',  imagemHero: '/hero/volkswagen-gol.avif' },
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
          carroceria: 'Sedã fastback de 2 portas',
        },
      },
      { id: 'volkswagen-fox', nome: 'Fox', imagem: '/modelos/volkswagen-fox.png' },
      { id: 'volkswagen-polo', nome: 'Polo', imagem: '/modelos/volkswagen-polo.png' },
    ],
  },
  {
    id: 'ford',
    nome: 'Ford',
    logo: '/marcas/ford.webp',
    modelos: [
      { id: 'ford-ka', nome: 'Ka', imagem: '/modelos/ford-ka.png' },
      { id: 'ford-fiesta', nome: 'Fiesta', imagem: '/modelos/ford-fiesta.png' },
      { id: 'ford-focus', nome: 'Focus', imagem: '/modelos/ford-focus.png' },
      { id: 'ford-ecosport', nome: 'EcoSport', imagem: '/modelos/ford-ecosport.png' },
    ],
  },
  {
    id: 'renault',
    nome: 'Renault',
    logo: '/marcas/renault.png',
    modelos: [
      {id: 'renault-megane', nome: 'Mégane', imagem: '/modelos/renault-megane.png'},
      {id: 'renault-sandero', nome: 'Sandero', imagem: '/modelos/renault-sandero.png'},
      {
        id: 'renault-clio',
        nome: 'Clio',
        imagem: '/modelos/renault-clio.png',
        imagemHero: '/hero/renault-clio.webp',
        historia:
        '',
        ficha: {
          anoProducao: '',
          motorizacao: '',
          carroceria: '',
        },
      },
      {
        id: 'renault-laguna',
        nome: 'Laguna',
        imagem: '/modelos/renault-laguna.png',
        imagemHero: '/hero/renault-laguna.webp',
        historia:
        '',
        ficha: {
          anoProducao: '',
          motorizacao: '',
          carroceria: '',
        },
      },
      
      {id: 'renault-scenic', nome: 'Scènic', imagem: '/modelos/renault-scenic.png'},

      {
        id: 'renault-logan',
        nome: 'Logan',
        imagem: '/modelos/renault-logan.png',
        imagemHero: '/hero/renault-logan.webp',
        historia:
        '',
        ficha: {
          anoProducao: '',
          motorizacao: '',
          carroceria: 'Sedan',
        },
      },
    ]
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
        '',
        ficha: {
          
        },
      },
      {id: 'peugeot-307', nome: '307', imagem: '/modelos/peugeot-307.png'},
      {id: 'peugeot-207', nome: '207', imagem: '/modelos/peugeot-207.png'},
      {
        id: 'peugeot-106',
        nome: '106',
        imagem: '/modelos/peugeot-106.png',
        imagemHero: '/hero/peugeot-106.webp',
        historia:
        '',
        ficha: {
          
        },
      },
    ]
  },
  {
    id: 'citroen',
    nome: 'Citroën',
    logo: '/marcas/citroen.png',
    modelos: [
      {id: 'citroen-c3', nome: 'C3', imagem: '/modelos/citroen-c3.png', imagemHero: '/hero/citroen-c3.webp'},
      {id: 'citroen-c4', nome: 'C4', imagem: '/modelos/citroen-c4.png', imagemHero: '/hero/citroen-c4.webp'},
       {
        id: 'citroen-xsara-picasso',
        nome: 'Xsara Picasso',
        imagem: '/modelos/citroen-xsara-picasso.png',
        imagemHero: '/hero/citroen-xsara-picasso.webp',
        historia:
        '',
        ficha: {
          
        },
      },
      {id: 'citroen-c3-picasso', nome: 'C3 Picasso', imagem: '/modelos/citroen-c3-picasso.png'},
            {
        id: 'citroen-xsara',
        nome: 'Xsara',
        imagem: '/modelos/citroen-xsara.png',
        imagemHero: '/hero/citroen-xsara.webp',
        historia:
        '',
        ficha: {
          anoProducao: '',
          motorizacao: '',
          carroceria: 'Coupé, Hatchback 5 portas, Station Wagon',
        },
      },
    ]
  },
];
