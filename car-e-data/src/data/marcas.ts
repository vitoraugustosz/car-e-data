import type { Marca } from '../types/carro';

export const marcas: Marca[] = [
  {
    id: 'fiat',
    nome: 'Fiat',
    logo: '/marcas/fiat.png',
    modelos: [
      { id: 'fiat-palio', nome: 'Palio', imagem: '/modelos/' },
      { id: 'fiat-uno', nome: 'Uno', imagem: '/modelos/fiat-uno.png' },
      { id: 'fiat-marea', nome: 'Marea', imagem: '/modelos/fiat-marea.png' },
      { id: 'fiat-strada', nome: 'Strada', imagem: '/modelos/' },
    ],
  },
  {
    id: 'chevrolet',
    nome: 'Chevrolet',
    logo: '/marcas/chevrolet.png',
    modelos: [
      { id: 'chevrolet-meriva', nome: 'Meriva', imagem: '/modelos/opel-meriva.png' },
      { id: 'chevrolet-corsa', nome: 'Corsa', imagem: '/modelos/opel-corsa.png' },
      { id: 'chevrolet-vectra', nome: 'Vectra', imagem: '/modelos/opel-vectra.png' },
      { id: 'chevrolet-astra', nome: 'Astra', imagem: '/modelos/opel-astra.png' },
    ],
  },
  {
    id: 'volkswagen',
    nome: 'Volkswagen',
    logo: '/marcas/volkswagen.png',
    modelos: [
      { id: 'volkswagen-gol', nome: 'Gol G2', imagem: '/modelos/gol-g2.webp' },
      { id: 'volkswagen-fusca', nome: 'Fusca', imagem: '/modelos/volkswagen-beetle.png' },
      { id: 'volkswagen-fox', nome: 'Fox', imagem: '/modelos/volkswagen-fox.png' },
      { id: 'volkswagen-polo', nome: 'Polo', imagem: '/modelos/volkswagen-polo.png' },
    ],
  },
  {
    id: 'ford',
    nome: 'Ford',
    logo: '/marcas/ford.png',
    modelos: [
      { id: 'ford-ka', nome: 'Ka', imagem: '/modelos/ford-ka.png' },
      { id: 'ford-fiesta', nome: 'Fiesta', imagem: '/modelos/ford-fiesta.png' },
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
      {id: 'renault-clio', nome: 'Clio', imagem: '/modelos/renault-clio.png'},
    ]
  },
];
