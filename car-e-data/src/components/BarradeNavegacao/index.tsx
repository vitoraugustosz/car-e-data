import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
//import BotaoPerfil from '../BotaoPerfil';
import { itensMenu } from '../../data/menu';
import { Link } from 'react-router';

const links = itensMenu.map((item) => (
   <Link to={item.caminho}>
  <Nav.Link key={item.caminho} href={item.caminho}>
   
    {item.rotulo}
    
  </Nav.Link>
  </Link>
));

function BarradeNavegacao() {
  
  return (
    <Navbar expand={false}
      data-bs-theme='dark'
      className='position-absolute top-0 start-0 w-100 z-2 bg-transparent py-3'>
        <Container fluid className='px-3 px-md-4'>
          <Navbar.Toggle aria-label="Abrir menu" className='border-0' />
          <Nav className='d-none d-sm-flex flex-row gap-4 fs-5'>{links}</Nav>
        {/*<BotaoPerfil />*/}
          <Navbar.Offcanvas placement="start">
            <Offcanvas.Header closeButton>
              <Offcanvas.Title>Car&Data</Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>
              <Nav className='flex-column'>{links}</Nav>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
    </Navbar>
  );
}

export default BarradeNavegacao;
