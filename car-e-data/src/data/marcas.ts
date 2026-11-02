import type { Marca } from '../types/carro';

export const marcas: Marca[] = [
  {
    id: 'fiat',
    nome: 'Fiat',
    logo: 'src/assets/marcas/fiat.png',
    modelos: [
      { id: 'fiat-palio', nome: 'Palio', imagem: 'src/assets/modelos/' },
      { id: 'fiat-uno', nome: 'Uno', imagem: 'src/assets/modelos/fiat-uno.png' },
      { id: 'fiat-marea', nome: 'Marea', imagem: 'src/assets/modelos/fiat-marea.png' },
      { id: 'fiat-strada', nome: 'Strada', imagem: 'src/assets/modelos/' },
    ],
  },
  {
    id: 'chevrolet',
    nome: 'Chevrolet',
    logo: 'src/assets/marcas/chevrolet.png',
    modelos: [
      { id: 'chevrolet-meriva', nome: 'Meriva', imagem: 'src/assets/modelos/opel-meriva.png' },
      { id: 'chevrolet-corsa', nome: 'Corsa', imagem: 'src/assets/modelos/opel-corsa.png' },
      { id: 'chevrolet-vectra', nome: 'Vectra', imagem: 'src/assets/modelos/opel-vectra.png' },
      { id: 'chevrolet-astra', nome: 'Astra', imagem: 'src/assets/modelos/opel-astra.png' },
    ],
  },
  {
    id: 'volkswagen',
    nome: 'Volkswagen',
    logo: 'src/assets/marcas/volkswagen.png',
    modelos: [
      { id: 'volkswagen-gol', nome: 'Gol G2', imagem: 'src/assets/modelos/gol-g2.webp' },
      { id: 'volkswagen-fusca', nome: 'Fusca', imagem: 'src/assets/modelos/volkswagen-beetle.png' },
      { id: 'volkswagen-fox', nome: 'Fox', imagem: 'src/assets/modelos/volkswagen-fox.png' },
      { id: 'volkswagen-polo', nome: 'Polo', imagem: 'src/assets/modelos/volkswagen-polo.png' },
    ],
  },
  {
    id: 'ford',
    nome: 'Ford',
    logo: 'src/assets/marcas/ford.png',
    modelos: [
      { id: 'ford-ka', nome: 'Ka', imagem: 'src/assets/modelos/ford-ka.png' },
      { id: 'ford-fiesta', nome: 'Fiesta', imagem: 'src/assets/modelos/ford-fiesta.png' },
      { id: 'ford-ecosport', nome: 'EcoSport', imagem: 'src/assets/modelos/ford-ecosport.png' },
    ],
  },
  {
    id: 'renault',
    nome: 'Renault',
    logo: 'src/assets/marcas/renault.png',
    modelos: [
      {id: 'renault-megane', nome: 'Mégane', imagem: 'src/assets/modelos/renault-megane.png'},
      {id: 'renault-sandero', nome: 'Sandero', imagem: 'src/assets/modelos/renault-sandero.png'},
      {id: 'renault-clio', nome: 'Clio', imagem: 'src/assets/modelos/renault-clio.png'},
    ]
  },
];
