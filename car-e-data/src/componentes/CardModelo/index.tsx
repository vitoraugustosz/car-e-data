import Card from 'react-bootstrap/Card';
import type { Modelo } from '../../types/carro';
import './styles.css';

interface CardModeloProps {
  modelo: Modelo;
}

export default function CardModelo({ modelo }: CardModeloProps) {
  return (
    <Card className="card-modelo">
      <Card.Img
        className="card-modelo__imagem"
        src={modelo.imagem}
        alt={modelo.nome}
        loading="lazy"
      />
      <Card.Body className="card-modelo__corpo">
        <Card.Title className="card-modelo__nome">{modelo.nome}</Card.Title>
      </Card.Body>
    </Card>
  );
}
