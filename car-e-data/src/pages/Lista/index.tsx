import { useMemo } from 'react';
import Alert from 'react-bootstrap/Alert';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';
import { Link, useParams } from 'react-router';
import CabecalhoLista from '../../components/CabecalhoLista';
import CardModeloLista from '../../components/CardModeloLista';
import useListas from '../../hooks/useListas';
import useMercadosFipe from '../../hooks/useMercadosFipe';
import type { ListaModelos } from '../../types/lista';
import { buscarModelosPorIds, notasDoModelo, ordenarModelosPorNota } from '../../utils/catalogo';
import NotFound from '../NotFound';

interface ConteudoListaProps {
  lista: ListaModelos;
}

function ConteudoLista({ lista }: ConteudoListaProps) {
  const { alternarModeloNaLista } = useListas();
  const modelosDaLista = useMemo(() => buscarModelosPorIds(lista.modeloIds), [lista.modeloIds]);
  const { mercados, carregando, falhas } = useMercadosFipe(modelosDaLista);
  const modelos = ordenarModelosPorNota(modelosDaLista, mercados);

  return (
    <Container as="main" className="py-5 mt-5">
      <CabecalhoLista lista={lista} />

      {carregando && modelos.length > 0 && (
        <div className="d-flex align-items-center gap-2 mb-3 text-light">
          <Spinner animation="border" size="sm" role="status" />
          <span>Consultando preços na tabela FIPE…</span>
        </div>
      )}
      {!carregando && falhas > 0 && (
        <Alert variant="warning">
          Não foi possível consultar a FIPE para {falhas} modelo(s). As notas deles podem estar
          incompletas.
        </Alert>
      )}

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
                notaGeral={notasDoModelo(modelo, mercados[modelo.id]).geral}
                aoRemover={() => alternarModeloNaLista(lista.id, modelo.id)}
              />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

function Lista() {
  const { listaId } = useParams();
  const { listas } = useListas();
  const lista = listas.find((item) => item.id === listaId);

  if (!lista) return <NotFound />;

  return <ConteudoLista key={lista.id} lista={lista} />;
}

export default Lista;