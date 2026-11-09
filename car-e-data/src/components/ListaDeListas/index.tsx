import Badge from 'react-bootstrap/Badge';
import ListGroup from 'react-bootstrap/ListGroup';
import { Link } from 'react-router';
import type { ListaModelos } from '../../types/lista';

interface ListaDeListasProps {
  listas: ListaModelos[];
  aoSelecionar?: () => void;
}

export default function ListaDeListas({ listas, aoSelecionar }: ListaDeListasProps) {
  if (listas.length === 0) {
    return <p className="text-white-50">Você ainda não tem listas.</p>;
  }

  return (
    <ListGroup>
      {listas.map((lista) => (
        <ListGroup.Item
          key={lista.id}
          action
          as={Link}
          to={`/listas/${lista.id}`}
          onClick={aoSelecionar}
          className="d-flex justify-content-between align-items-center"
        >
          {lista.nome}
          <Badge bg="secondary" pill>
            {lista.modeloIds.length}
          </Badge>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}
