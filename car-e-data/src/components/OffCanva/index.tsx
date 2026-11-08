import Nav from 'react-bootstrap/Nav';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { itensMenu } from '../../data/menu';

interface OffCanvaProps {
  aberto: boolean;
  aoFechar: () => void;
}

export default function OffCanva({ aberto, aoFechar }: OffCanvaProps) {
  return (
    <Offcanvas show={aberto} onHide={aoFechar} placement="start">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Car&Data</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <Nav className="flex-column">
          {itensMenu.map((item) => (
            <Nav.Link key={item.caminho} href={item.caminho}>
              {item.rotulo}
            </Nav.Link>
          ))}
        </Nav>
      </Offcanvas.Body>
    </Offcanvas>
  );
}
