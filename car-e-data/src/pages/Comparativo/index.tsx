import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';

import CardComparacao from '../../components/CardComparacao';
import SeletorModelos from '../../components/SeletorModelos';
import { marcas } from '../../data/marcas';
import useMercadoFipe from '../../hooks/useMercadoFipe';
import {
  buscarModeloPorId,
  criteriosDoModelo,
  notasDoModelo,
  type ModeloEncontrado,
} from '../../utils/catalogo';
import { destaqueEntre, montarLinhasCriterios } from '../../utils/notas';

const titulosDasAreas: string[] = ['Primeiro carro', 'Segundo carro'];

interface ResultadoComparacaoProps {
  a: ModeloEncontrado;
  b: ModeloEncontrado;
}

function ResultadoComparacao({ a, b }: ResultadoComparacaoProps) {
  const fipeA = useMercadoFipe(a.modelo.codigoFipe, a.modelo.anoFipe);
  const fipeB = useMercadoFipe(b.modelo.codigoFipe, b.modelo.anoFipe);

  if (fipeA.carregando || fipeB.carregando) {
    return (
      <div className="d-flex justify-content-center align-items-center gap-2 text-light">
        <Spinner animation="border" size="sm" role="status" />
        <span>Consultando preços na tabela FIPE…</span>
      </div>
    );
  }

  const notasA = notasDoModelo(a.modelo, fipeA.mercado);
  const notasB = notasDoModelo(b.modelo, fipeB.mercado);
  const criteriosA = criteriosDoModelo(a.modelo, fipeA.mercado);
  const criteriosB = criteriosDoModelo(b.modelo, fipeB.mercado);
  const erro = fipeA.erro ?? fipeB.erro;

  return (
    <>
      {erro && (
        <Alert variant="warning">
          Não foi possível consultar a FIPE agora ({erro}). As notas de preço e custo podem estar
          incompletas.
        </Alert>
      )}
      <Row className="g-4 justify-content-center">
        <Col xs={12} md={6} lg={5}>
          <CardComparacao
            titulo={`${a.marca.nome} ${a.modelo.nome}`}
            imagem={a.modelo.imagem}
            notaGeral={notasA.geral}
            destaqueGeral={destaqueEntre(notasA.geral, notasB.geral)}
            criterios={montarLinhasCriterios(criteriosA, criteriosB)}
          />
        </Col>
        <Col xs={12} md={6} lg={5}>
          <CardComparacao
            titulo={`${b.marca.nome} ${b.modelo.nome}`}
            imagem={b.modelo.imagem}
            notaGeral={notasB.geral}
            destaqueGeral={destaqueEntre(notasB.geral, notasA.geral)}
            criterios={montarLinhasCriterios(criteriosB, criteriosA)}
          />
        </Col>
      </Row>
    </>
  );
}

function Comparativo() {
  const [idsSelecionados, setIdsSelecionados] = useState<string[]>(['', '']);

  function selecionar(posicao: number, modeloId: string): void {
    setIdsSelecionados((atuais) => atuais.map((id, i) => (i === posicao ? modeloId : id)));
  }

  const modeloA = buscarModeloPorId(idsSelecionados[0]);
  const modeloB = buscarModeloPorId(idsSelecionados[1]);

  return (
    <Container as="main" className="min-vh-100 pt-5 pb-5">
      <Row className="w-100 mt-4 g-4 justify-content-center">
        {titulosDasAreas.map((titulo, posicao) => (
          <Col key={titulo} xs={12} md={6} lg={5}>
            <Card border="light" bg="transparent" text="white" className="rounded-4 h-100">
              <Card.Body className="p-4">
                <Card.Title as="h2" className="fs-4 mb-4">
                  {titulo}
                </Card.Title>
                <SeletorModelos
                  marcas={marcas}
                  aoSelecionar={(modeloId) => selecionar(posicao, modeloId)}
                />
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {modeloA && modeloB && (
        <section className="mt-5" aria-label="Resultado da comparação">
          <ResultadoComparacao
            key={`${modeloA.modelo.id}-${modeloB.modelo.id}`}
            a={modeloA}
            b={modeloB}
          />
        </section>
      )}
    </Container>
  );
}

export default Comparativo;
