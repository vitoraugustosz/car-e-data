import Container from 'react-bootstrap/Container';
import { useParams } from 'react-router';
import HeroImage from '../../components/HeroImage';

import TabelaFicha from '../../components/TabelaFicha';
import { buscarModeloPorId, montarLinhasFicha, notasDoModelo } from '../../utils/catalogo.ts';
import NotFound from '../NotFound';
import NotaGeral from '../../components/NotaGeral';
import BotaoFavoritar from '../../components/BotaoFavoritar/index.tsx';


const TEXTO_HISTORIA_INDISPONIVEL = 'A história deste modelo ainda não foi cadastrada.';

function ModeloInfo() {
    const { modeloId } = useParams();
    const encontrado = buscarModeloPorId(modeloId);

    if (!encontrado) return <NotFound />;

    const { marca, modelo } = encontrado;
    const imagem_hero_padrao = `/hero/padrao/${marca.nome}.webp`; //foto do emblema da marca se não tiver do modelo
    return (
    <>
      <HeroImage
        imagem={modelo.imagemHero ?? imagem_hero_padrao}
        imagemReserva={imagem_hero_padrao}
        titulo={`${marca.nome} ${modelo.nome}`}
        subtitulo={marca.nome}
      >
        <div className="position-absolute bottom-0 start-0 z-1 m-3 m-md-4">
          <BotaoFavoritar modeloId={modelo.id} />
        </div>
        <NotaGeral nota={notasDoModelo(modelo).geral} />
      </HeroImage>

      <Container as="main" className="py-5">
        <section className="mb-5" aria-labelledby="titulo-historia">
          <h2 id="titulo-historia" className="fs-3 mb-3">
            História
          </h2>
          <p className="lead mb-0">{modelo.historia ?? TEXTO_HISTORIA_INDISPONIVEL}</p>
        </section>

        <section aria-labelledby="titulo-ficha">
          <h2 id="titulo-ficha" className="fs-3 mb-3">
            Ficha técnica
          </h2>
          <TabelaFicha linhas={montarLinhasFicha(modelo.ficha)} />
        </section>
      </Container>
    </>
  );
}

export default ModeloInfo