import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import type { Modelo } from '../../types/carro';
import CardModelo from '.';

const modelo: Modelo = {
  id: 'fiat-palio',
  nome: 'Palio',
  imagem: '/modelos/fiat-palio.png',
};

function renderizarCard(props: Partial<Parameters<typeof CardModelo>[0]> = {}) {
  return render(
    <MemoryRouter>
      <CardModelo modelo={modelo} {...props} />
    </MemoryRouter>,
  );
}

describe('CardModelo', () => {
  it('mostra a imagem e o nome do modelo', () => {
    renderizarCard();

    const imagem = screen.getByRole('img', { name: 'Palio' });
    expect(imagem).toHaveAttribute('src', '/modelos/fiat-palio.png');
    expect(screen.getByText('Palio')).toBeInTheDocument();
  });

  it('leva à página do modelo ao clicar no nome', () => {
    renderizarCard();

    expect(screen.getByRole('link', { name: 'Palio' })).toHaveAttribute(
      'href',
      '/modelo/fiat-palio',
    );
  });

  it('mostra as ações extras somente quando elas são informadas', () => {
    const { unmount } = renderizarCard();
    expect(screen.queryByRole('button', { name: 'Remover' })).not.toBeInTheDocument();
    unmount();

    renderizarCard({ acoes: <button type="button">Remover</button> });
    expect(screen.getByRole('button', { name: 'Remover' })).toBeInTheDocument();
  });

  it('aplica a classe extra recebida no card', () => {
    renderizarCard({ className: 'w-100' });

    expect(screen.getByRole('link', { name: 'Palio' }).closest('.card')).toHaveClass('w-100');
  });
});
