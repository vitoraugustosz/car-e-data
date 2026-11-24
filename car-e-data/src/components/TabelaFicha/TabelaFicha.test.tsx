import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { montarLinhasFicha, TEXTO_DADO_INDISPONIVEL } from '../../utils/catalogo';
import TabelaFicha from '.';

describe('TabelaFicha', () => {
  it('mostra uma linha para cada item da ficha', () => {
    const linhas = [
      { rotulo: 'Potência', valor: '110 cv' },
      { rotulo: 'Torque', valor: '15 kgfm' },
    ];

    render(<TabelaFicha linhas={linhas} />);

    expect(screen.getAllByRole('row')).toHaveLength(2);
    expect(screen.getByRole('rowheader', { name: 'Potência' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '110 cv' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '15 kgfm' })).toBeInTheDocument();
  });

  it('destaca em itálico os dados que não estão disponíveis', () => {
    render(<TabelaFicha linhas={montarLinhasFicha({ potencia: '110 cv' })} />);

    expect(screen.getByRole('cell', { name: '110 cv' })).not.toHaveClass('fst-italic');
    const indisponiveis = screen.getAllByRole('cell', { name: TEXTO_DADO_INDISPONIVEL });
    expect(indisponiveis.length).toBeGreaterThan(0);
    indisponiveis.forEach((celula) => expect(celula).toHaveClass('fst-italic'));
  });

  it('não mostra linhas quando a lista está vazia', () => {
    render(<TabelaFicha linhas={[]} />);

    expect(screen.queryAllByRole('row')).toHaveLength(0);
  });
});
