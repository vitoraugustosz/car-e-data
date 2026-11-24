import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { LinhaCriterio } from '../../types/nota';
import CardComparacao from '.';

const criterios: LinhaCriterio[] = [
  { rotulo: 'Preço', nota: 8, destaque: 'destaque' },
  { rotulo: 'Custo', nota: 5, destaque: 'apagado' },
  { rotulo: 'Consumo', destaque: 'neutro' },
];

function renderizarCard() {
  return render(
    <CardComparacao
      titulo="Fiat Palio"
      imagem="/modelos/fiat-palio.png"
      notaGeral={7.5}
      destaqueGeral="destaque"
      criterios={criterios}
    />,
  );
}

describe('CardComparacao', () => {
  it('mostra o título, a foto, a nota geral e o rótulo de cada critério', () => {
    renderizarCard();

    expect(screen.getByRole('img', { name: 'Fiat Palio' })).toHaveAttribute(
      'src',
      '/modelos/fiat-palio.png',
    );
    expect(screen.getByRole('heading', { name: 'Fiat Palio' })).toBeInTheDocument();
    expect(screen.getByText('7.5')).toBeInTheDocument();
    ['Preço', 'Custo', 'Consumo'].forEach((rotulo) => {
      expect(screen.getByText(rotulo)).toBeInTheDocument();
    });
  });

  it('destaca a maior nota em verde e apaga a menor em cinza', () => {
    renderizarCard();

    const maior = screen.getByText('8.0');
    expect(maior).toHaveClass('text-success', 'fs-5');

    const menor = screen.getByText('5.0');
    expect(menor).toHaveClass('text-secondary', 'fs-6');
    expect(menor).not.toHaveClass('text-success');
  });

  it('mostra um traço e uma barra vazia quando falta a nota', () => {
    renderizarCard();

    expect(screen.getByText('—')).toBeInTheDocument();
    const barras = screen.getAllByRole('progressbar');
    expect(barras).toHaveLength(3);
    expect(barras[0]).toHaveAttribute('aria-valuenow', '80');
    expect(barras[2]).toHaveAttribute('aria-valuenow', '0');
  });
});
