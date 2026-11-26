import Container from 'react-bootstrap/Container';
import { Link } from 'react-router';

function NotFound() {
  return (
    <Container
      as="main"
      className="d-flex flex-column justify-content-center align-items-center text-center min-vh-100"
    >
      <img src='/404.png' width={400}/>
      <h1>404</h1>
      <h2>Página não encontrada</h2>
      <p>
        Parece que pegamos o caminho errado. Essa página não existe ou foi movida.
      </p>
      <Link to="/" className="btn btn-outline-light">
        Voltar ao início
      </Link>
    </Container>
  );
}

export default NotFound;