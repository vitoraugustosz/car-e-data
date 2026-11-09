import type { ReactNode } from 'react';
import Card from 'react-bootstrap/Card';
import Ratio from 'react-bootstrap/Ratio';
import { Link } from 'react-router';
import type { Modelo } from '../../types/carro';

interface CardModeloProps {
  modelo: Modelo;
  className?: string;
  acoes?: ReactNode;
}

export default function CardModelo({ modelo, className = '', acoes }: CardModeloProps) {
  return (
    <Card
      bg="transparent"
      border="white"
      className={`rounded-4 overflow-hidden ${className}`}
    >
      <Ratio aspectRatio="4x3">
        <Card.Img
          className="object-fit-contain p-2"
          src={modelo.imagem}
          alt={modelo.nome}
          loading="lazy"
        />
      </Ratio>
      <Card.Body className="px-3 pb-3 pt-0">
        <Card.Title className="m-0 fs-6">
          <Link
            to={`/modelo/${modelo.id}`}
            className="stretched-link text-light text-decoration-none"
          >
            {modelo.nome}
          </Link>
        </Card.Title>
        {acoes && <div className="position-relative z-2 mt-2">{acoes}</div>}
      </Card.Body>
    </Card>
  );
}
