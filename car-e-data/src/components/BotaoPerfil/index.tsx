import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Stack from 'react-bootstrap/Stack';
import { Link } from 'react-router';
import useListas from '../../hooks/useListas';
import FormNovaLista from '../FormNovaLista';
import ListaDeListas from '../ListaDeListas';

export default function BotaoPerfil() {
  const [aberto, setAberto] = useState(false);
  const { listas } = useListas();

  const fechar = () => setAberto(false);

  return (
    <>
      <Button variant="outline-light" size="sm" onClick={() => setAberto(true)}>
        Perfil
      </Button>
      <Offcanvas show={aberto} onHide={fechar} placement="start">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Meu perfil</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Stack gap={4}>
            <section aria-labelledby="perfil-conta">
              <h3 id="perfil-conta" className="fs-6 text-uppercase text-white-50">
                Conta
              </h3>
              <p className="mb-0">As informações da conta serão adicionadas em breve.</p>
            </section>

            <section aria-labelledby="perfil-listas">
              <h3 id="perfil-listas" className="fs-6 text-uppercase text-white-50">
                Minhas listas
              </h3>
              <ListaDeListas listas={listas} aoSelecionar={fechar} />
              <div className="mt-3">
                <FormNovaLista />
              </div>
              <Link to="/listas" onClick={fechar} className="d-inline-block mt-3">
                Ver todas as listas
              </Link>
            </section>
          </Stack>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
