import { Fragment, useRef, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import BotaoPerfil from '../BotaoPerfil';
import BuscaCatalogo from '../BuscaCatalogo';
import type { PesquisaCatalogo } from '../BuscaCatalogo';
import IconeBusca from '../IconeBusca';
import { itensMenu } from '../../data/menu';
import { rolarAteElemento } from '../../utils/rolagem';
import { Link, useNavigate } from 'react-router';

// `abrirBusca` só é passado na barra do topo: o ícone de busca fica ao lado do item "Catálogo".
// Dentro do menu lateral a busca já aparece logo abaixo dos links.
function criarLinks(abrirBusca?: () => void) {
  return itensMenu.map((item) => {
    const link = (
      <Link to={item.caminho}>
        <Nav.Link href={item.caminho}>{item.rotulo}</Nav.Link>
      </Link>
    );

    if (!item.comBusca || !abrirBusca) {
      return <Fragment key={item.caminho}>{link}</Fragment>;
    }

    return (
      <div key={item.caminho} className="d-flex align-items-center">
        {link}
        <button
          type="button"
          className="nav-link d-flex align-items-center ps-2"
          aria-label="Abrir busca no catálogo"
          onClick={abrirBusca}
        >
          <IconeBusca />
        </button>
      </div>
    );
  });
}

function BarradeNavegacao() {
  const [menuAberto, setMenuAberto] = useState(false);
  const pesquisaPendente = useRef<PesquisaCatalogo | null>(null);
  const navigate = useNavigate();

  const abrirBusca = () => setMenuAberto(true);

  function aoPesquisar(pesquisa: PesquisaCatalogo) {
    pesquisaPendente.current = pesquisa;
    setMenuAberto(false);
  }

  // Só age depois que o menu terminou de fechar, para a rolagem da página não ser bloqueada.
  function irParaResultado() {
    const pesquisa = pesquisaPendente.current;
    pesquisaPendente.current = null;
    if (!pesquisa) return;

    if (pesquisa.modeloId) {
      navigate(`/modelo/${pesquisa.modeloId}`);
    } else {
      rolarAteElemento(document.getElementById(`marca-${pesquisa.marcaId}`));
    }
  }

  return (
    <Navbar
      expand={false}
      expanded={menuAberto}
      onToggle={setMenuAberto}
      data-bs-theme="dark"
      className="position-absolute top-0 start-0 w-100 z-2 bg-transparent py-3"
    >
      <Container fluid className="px-3 px-md-4">
        <Navbar.Toggle label="Abrir menu" className="border-0" />
        <Nav className="d-none d-sm-flex flex-row gap-4 fs-5">{criarLinks(abrirBusca)}</Nav>
        <BotaoPerfil />
        <Navbar.Offcanvas placement="start" onExited={irParaResultado}>
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Car&Data</Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            <Nav className="flex-column">{criarLinks()}</Nav>
            <BuscaCatalogo aoPesquisar={aoPesquisar} />
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}

export default BarradeNavegacao;
