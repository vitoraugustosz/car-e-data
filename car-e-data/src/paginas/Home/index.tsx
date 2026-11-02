import BarradeNavegacao from '../../componentes/BarradeNavegacao';
import CarrosselMarca from '../../componentes/CarrosselMarca';
import HeroImage from '../../componentes/HeroImage';
import { marcas } from '../../data/marcas';
import './styles.css';

export default function Home() {
  return (
    <>
      <HeroImage imagem="car-e-data\src\assets\image-hero.webp" subtitulo="Catálogo de carros brasileiros">
        <BarradeNavegacao />
      </HeroImage>
      <main className="home">
        <h2 className="home__titulo">MARCAS</h2>
        {marcas.map((marca) => (
          <CarrosselMarca key={marca.id} marca={marca} />
        ))}
      </main>
    </>
  );
}
