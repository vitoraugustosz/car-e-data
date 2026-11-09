import Container from 'react-bootstrap/Container';
import FormNovaLista from '../../components/FormNovaLista';
import ListaDeListas from '../../components/ListaDeListas';
import useListas from '../../hooks/useListas';

function MinhasListas() {
  const { listas } = useListas();

  return (
    <Container as="main" className="py-5 mt-5">
      <h1 className="fs-2 mb-4">Minhas listas</h1>
      <ListaDeListas listas={listas} />
      <h2 className="fs-5 mt-4 mb-3">Nova lista</h2>
      <FormNovaLista />
    </Container>
  );
}

export default MinhasListas;
