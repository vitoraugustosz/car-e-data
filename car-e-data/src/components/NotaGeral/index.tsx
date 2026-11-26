import Card from 'react-bootstrap/Card';
import { formatarNota } from '../../utils/catalogo';

interface NotaGeralProps {
  nota?: number;
}

function NotaGeral({ nota }: NotaGeralProps) {
  const rotuloAcessivel =
    nota === undefined ? 'Nota geral ainda indisponível' : `Nota geral ${formatarNota(nota)} de 10`;

  return (
    <Card
      border="light"
      text="white"
      role="img"
      aria-label={rotuloAcessivel}
      className="position-absolute bottom-0 end-0 z-1 m-3 m-md-4 rounded-3 text-center bg-black bg-opacity-75"
    >
      <Card.Body className="px-3 py-2" aria-hidden="true">
        <Card.Text as="span" className="d-block small text-uppercase">
          Nota geral
        </Card.Text>
        <Card.Text as="span" className="d-block fs-2 fw-semibold lh-1">
          {formatarNota(nota)}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default NotaGeral;
