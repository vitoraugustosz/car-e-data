import Alert from 'react-bootstrap/Alert';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { Link, useParams } from 'react-router';
import CabecalhoLista from '../../components/CabecalhoLista';
import CardModeloLista from '../../components/CardModeloLista';
import useListas from '../../hooks/useListas';
import { buscarModelosPorIds, ordenarModelosPorNota } from '../../utils/catalogo';
import NotFound from '../NotFound';

function Lista() {
  const { listaId } = useParams();
  const { listas, alternarModeloNaLista } = useListas();
  const lista = listas.find((item) => item.id === listaId);

  if (!lista) return <NotFound />;

  const modelos = ordenarModelosPorNota(buscarModelosPorIds(lista.modeloIds));

  return (
    <Container as="main" className="py-5 mt-5">
      <CabecalhoLista lista={lista} />

      {modelos.length === 0 ? (
        <Alert variant="secondary" className="d-flex flex-wrap align-items-center gap-3">
          <span>Nenhum modelo nesta lista ainda.</span>
          <Link to="/" className="btn btn-light btn-sm">
            Explorar o catálogo
          </Link>
        </Alert>
      ) : (
        <Row xs={1} sm={2} lg={4} className="g-4">
          {modelos.map((modelo, indice) => (
            <Col key={modelo.id}>
              <CardModeloLista
                modelo={modelo}
                posicao={indice + 1}
                aoRemover={() => alternarModeloNaLista(lista.id, modelo.id)}
              />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default Lista;
