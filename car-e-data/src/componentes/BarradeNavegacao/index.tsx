import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Offcanvas from "react-bootstrap/Offcanvas";
import MenuHamburguer from "../OffCanva";

// const BarradeNavegacao = ({page}: {page: string}) => {
//     return (
//         <>
//             <Nav className="justify-content-end" activeKey="/home">
//                 <Nav.Item>
//                     <Nav.Link href="/home" className={isDisabled(page, 'home')}>Home</Nav.Link>
//                 </Nav.Item>
//                 <Nav.Item>
//                     <Nav.Link eventKey="link-1" className={isDisabled(page, 'comparativo')}>Comparativo</Nav.Link>
//                 </Nav.Item>
//                 <Nav.Item>
//                     <Nav.Link eventKey="link-2" className={isDisabled(page, 'catalogo')}>Catálogo</Nav.Link>
//                 </Nav.Item>
//                 <Nav.Item>
//                     <Nav.Link className={isDisabled(page, 'perfil')}>
//                         Perfil
//                     </Nav.Link>
//                 </Nav.Item>
//             </Nav>
//         </>
//     )
// }

function BarradeNavegacao({ page }: { page: string }) {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <MenuHamburguer></MenuHamburguer>
        {/* <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand> */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="justify-content-end" activeKey="/home">
            <Nav.Item>
              <Nav.Link href="/home" className={isDisabled(page, "home")}>
                Home
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                eventKey="link-1"
                className={isDisabled(page, "comparativo")}
              >
                Comparativo
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                eventKey="link-2"
                className={isDisabled(page, "catalogo")}
              >
                Catálogo
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link className={isDisabled(page, "perfil")}>Perfil</Nav.Link>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

const isDisabled = (page: string, item: string) => {
  return `${page === item ? "disabled" : ""}`;
};

export default BarradeNavegacao;
