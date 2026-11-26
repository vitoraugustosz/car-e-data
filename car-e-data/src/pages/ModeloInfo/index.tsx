import Alert from 'react-bootstrap/Alert';
import Container from 'react-bootstrap/Container';
import Spinner from 'react-bootstrap/Spinner';
import { useParams } from 'react-router';
import BotaoFavoritar from '../../components/BotaoFavoritar';
import HeroImage from '../../components/HeroImage';
import NotaGeral from '../../components/NotaGeral';
import TabelaFicha from '../../components/TabelaFicha';
import useMercadoFipe from '../../hooks/useMercadoFipe';
import type { Marca, Modelo } from '../../types/carro';
import { buscarModeloPorId, montarLinhasFicha, notasDoModelo } from '../../utils/catalogo';
import NotFound from '../NotFound';

const TEXTO_HISTORIA_INDISPONIVEL = 'A história deste modelo ainda não foi cadastrada.';

interface ConteudoModeloProps {
  marca: Marca;
  modelo: Modelo;
}

function ConteudoModelo({ marca, modelo }: ConteudoModeloProps) {
  const { mercado, veiculo, carregando, erro } = useMercadoFipe(modelo.codigoFipe, modelo.anoFipe);
  console.log(veiculo?.price, veiculo?.referenceMonth, mercado, carregando, erro);
  const imagemHeroPadrao = `/hero/padrao/${marca.nome}.webp`;
  const notas = notasDoModelo(modelo, mercado);
  const precoReferencia = veiculo
    ? `${veiculo.price} (${veiculo.referenceMonth})`
    : modelo.ficha?.precoReferencia;
  const linhasFicha = montarLinhasFicha({ ...modelo.ficha, precoReferencia });

  return (
    <>
      <HeroImage
        imagem={modelo.imagemHero ?? imagemHeroPadrao}
        imagemReserva={imagemHeroPadrao}
        titulo={`${marca.nome} ${modelo.nome}`}
        subtitulo={marca.nome}
      >
        <div className="position-absolute bottom-0 start-0 z-1 m-3 m-md-4">
          <BotaoFavoritar modeloId={modelo.id} />
        </div>
        <NotaGeral nota={notas.geral} />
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
          {carregando && (
            <div className="d-flex align-items-center gap-2 mb-3">
              <Spinner animation="border" size="sm" role="status" />
              <span>Consultando preço na tabela FIPE…</span>
            </div>
          )}
          {erro && (
            <Alert variant="warning">
              Não foi possível consultar a FIPE agora ({erro}). Preço e nota de custo podem estar
              incompletos.
            </Alert>
          )}
          {veiculo && (
            <Alert variant="success" className="py-2">
              Preço atualizado pela tabela FIPE de {veiculo.referenceMonth}.
            </Alert>
          )}
          <TabelaFicha linhas={linhasFicha} />
        </section>
      </Container>
    </>
  );
}

function ModeloInfo() {
  const { modeloId } = useParams();
  const encontrado = buscarModeloPorId(modeloId);

  if (!encontrado) return <NotFound />;

  return (
    <ConteudoModelo
      key={encontrado.modelo.id}
      marca={encontrado.marca}
      modelo={encontrado.modelo}
    />
  );
}

export default ModeloInfo;
