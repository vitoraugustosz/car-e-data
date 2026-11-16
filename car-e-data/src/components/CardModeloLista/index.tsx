import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import type { Modelo } from '../../types/carro';
import { formatarNota, notasDoModelo } from '../../utils/catalogo';
import CardModelo from '../CardModelo';

interface CardModeloListaProps {
  modelo: Modelo;
  posicao: number;
  aoRemover: () => void;
}

export default function CardModeloLista({ modelo, posicao, aoRemover }: CardModeloListaProps) {
  return (
    <CardModelo
      modelo={modelo}
      className="w-100 h-100"
      acoes={
        <div className="d-flex justify-content-between align-items-center">
          <Badge bg="light" text="dark">
            {posicao}º · Nota {formatarNota(notasDoModelo(modelo).geral)}
          </Badge>
          <Button size="sm" variant="outline-danger" onClick={aoRemover}>
            Remover
          </Button>
        </div>
      }
    />
  );
}
