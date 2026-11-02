import type { Marca } from '../types/carro';

export const marcas: Marca[] = [
  {
    id: 'fiat',
    nome: 'Fiat',
    logo: '../assets/marcas/fiat.png',
    modelos: [
      { id: 'fiat-palio', nome: 'Palio', imagem: '../assets/modelos/' },
      { id: 'fiat-uno', nome: 'Uno', imagem: '../assets/modelos/' },
      { id: 'fiat-marea', nome: 'Marea', imagem: '../assets/modelos/' },
      { id: 'fiat-strada', nome: 'Strada', imagem: '../assets/modelos/' },
    ],
  },
  {
    id: 'chevrolet',
    nome: 'Chevrolet',
    logo: '../assets/marcas/chevrolet.png',
    modelos: [
      { id: 'chevrolet-celta', nome: 'Celta', imagem: '../assets/modelos/' },
      { id: 'chevrolet-corsa', nome: 'Corsa', imagem: '../assets/modelos/' },
      { id: 'chevrolet-onix', nome: 'Onix', imagem: '../assets/modelos/' },
      { id: 'chevrolet-s10', nome: 'S10', imagem: '../assets/modelos/' },
    ],
  },
  {
    id: 'volkswagen',
    nome: 'Volkswagen',
    logo: '../assets/marcas/volkswagen.png',
    modelos: [
      { id: 'volkswagen-gol', nome: 'Gol G2', imagem: '../assets/modelos/gol-g2.webp' },
      { id: 'volkswagen-fusca', nome: 'Fusca', imagem: '../assets/modelos/' },
      { id: 'volkswagen-fox', nome: 'Fox', imagem: '../assets/modelos/volkswagen-fox.png' },
      { id: 'volkswagen-saveiro', nome: 'Saveiro', imagem: '../assets/modelos/' },
    ],
  },
  {
    id: 'ford',
    nome: 'Ford',
    logo: '../assets/marcas/ford.png',
    modelos: [
      { id: 'ford-ka', nome: 'Ka', imagem: '/modelos/ford-ka.png' },
      { id: 'ford-fiesta', nome: 'Fiesta', imagem: '/modelos/' },
      { id: 'ford-ecosport', nome: 'EcoSport', imagem: '/modelos/' },
    ],
  },
];
