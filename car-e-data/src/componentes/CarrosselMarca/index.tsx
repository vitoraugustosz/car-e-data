import CardModelo from '../CardModelo';
import { useScrollHorizontal } from '../../hooks/useScrollHorizontal';
import type { Marca } from '../../types/carro';
import './styles.css';

interface CarrosselMarcaProps {
  marca: Marca;
}


function CarrosselMarca({ marca }: CarrosselMarcaProps) {
  const { ref, rolar } = useScrollHorizontal();

  return (
    <section className="carrossel-marca" aria-label={`Modelos ${marca.nome}`}>
      <img className="carrossel-marca__logo" src={marca.logo} alt={marca.nome} />
      <div className="carrossel-marca__area">
        <button
          type="button"
          className="carrossel-marca__seta carrossel-marca__seta--esquerda"
          onClick={() => rolar('esquerda')}
          aria-label={`Ver modelos anteriores da ${marca.nome}`}
        >
          ‹
        </button>
        <div className="carrossel-marca__faixa" ref={ref}>
          {marca.modelos.map((modelo) => (
            <CardModelo key={modelo.id} modelo={modelo} />
          ))}
        </div>
        <button
          type="button"
          className="carrossel-marca__seta carrossel-marca__seta--direita"
          onClick={() => rolar('direita')}
          aria-label={`Ver mais modelos da ${marca.nome}`}
        >
          ›
        </button>
      </div>
    </section>
  );
}

export default CarrosselMarca
