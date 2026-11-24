import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NotaGeral from '.';

describe('NotaGeral', () => {
  it('mostra o rótulo e a nota com uma casa decimal', () => {
    render(<NotaGeral nota={8.4} />);

    expect(screen.getByText('Nota geral')).toBeInTheDocument();
    expect(screen.getByText('8.4')).toBeInTheDocument();
  });

  it('descreve a nota para leitores de tela', () => {
    render(<NotaGeral nota={10} />);

    expect(screen.getByRole('img', { name: 'Nota geral 10.0 de 10' })).toBeInTheDocument();
  });

  it('mostra um traço quando a nota está indisponível', () => {
    render(<NotaGeral />);

    expect(screen.getByText('—')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Nota geral ainda indisponível' })).toBeInTheDocument();
  });
});
