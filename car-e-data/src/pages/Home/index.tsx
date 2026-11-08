import BarradeNavegacao from '../../components/BarradeNavegacao';
import CarrosselMarca from '../../components/CarrosselMarca';
import HeroImage from '../../components/HeroImage';
import { marcas } from '../../data/marcas';

export default function Home() {
  return (
    <>
      <HeroImage imagem="/image-hero.webp" subtitulo="Catálogo de carros brasileiros">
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
