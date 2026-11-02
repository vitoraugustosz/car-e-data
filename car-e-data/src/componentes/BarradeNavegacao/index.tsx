import { useState } from 'react';
import OffCanva from '../OffCanva';
import { itensMenu } from '../../data/menu';
import './styles.css';

export default function BarradeNavegacao() {
  const [menuAberto, setMenuAberto] = useState<boolean>(false);

  return (
    <>
      <nav className="barra-navegacao" aria-label="Principal">
        <button
          type="button"
          className="barra-navegacao__menu"
          onClick={() => setMenuAberto(true)}
          aria-label="Abrir menu"
        >
          <svg width="32" height="24" viewBox="0 0 32 24" aria-hidden="true">
            <path d="M2 4h28M2 12h28M2 20h28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>
        <ul className="barra-navegacao__links">
          {itensMenu.map((item) => (
            <li key={item.caminho}>
              <a href={item.caminho}>{item.rotulo}</a>
            </li>
          ))}
        </ul>
      </nav>
      <OffCanva aberto={menuAberto} aoFechar={() => setMenuAberto(false)} />
    </>
  );
}
