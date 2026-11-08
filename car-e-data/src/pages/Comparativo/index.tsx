import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import BarradeNavegacao from '../../componentes/BarradeNavegacao';
import SeletorModelos from '../../componentes/SeletorModelos';
import { marcas } from '../../data/marcas';

const titulosDasAreas: string[] = ['Primeiro carro', 'Segundo carro'];

function Comparativo() {


    return (
        <>
        <BarradeNavegacao/>
         <Container as="main" className="min-vh-100 d-flex align-items-center pt-5 pb-4">
        <Row className="w-100 mt-4 g-4 justify-content-center">
          {titulosDasAreas.map((titulo) => (
            <Col key={titulo} xs={12} md={6} lg={5}>
              <Card border="light" bg="transparent" text="white" className="rounded-4 h-100">
                <Card.Body className="p-4">
                  <Card.Title as="h2" className="fs-4 mb-4">
                    {titulo}
                  </Card.Title>
                  <SeletorModelos marcas={marcas} />
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
        </>
    )
}



export default Comparativo;