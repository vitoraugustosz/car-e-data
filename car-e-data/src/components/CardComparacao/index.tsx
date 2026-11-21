import Card from 'react-bootstrap/Card';
import ProgressBar from 'react-bootstrap/ProgressBar';
import Ratio from 'react-bootstrap/Ratio';
import Stack from 'react-bootstrap/Stack';
import type { Destaque, LinhaCriterio } from '../../types/nota';
import { formatarNota } from '../../utils/catalogo';

const ESTILOS: Record<Destaque, { cor: string; barra: string }> = {
  destaque: { cor: 'text-success fw-bold', barra: 'success' },
  apagado: { cor: 'text-secondary', barra: 'secondary' },
  neutro: { cor: 'text-light', barra: 'light' },
};

interface CardComparacaoProps {
  titulo: string;
  imagem: string;
  notaGeral?: number;
  destaqueGeral: Destaque;
  criterios: LinhaCriterio[];
}

function LinhaNota({ rotulo, nota, destaque }: LinhaCriterio) {
  const estilo = ESTILOS[destaque];
  const tamanho = destaque === 'destaque' ? 'fs-5' : 'fs-6';

  return (
    <div>
      <div className="d-flex justify-content-between align-items-baseline">
        <span className="small">{rotulo}</span>
        <span className={`${estilo.cor} ${tamanho}`}>{formatarNota(nota)}</span>
      </div>
      <ProgressBar now={(nota ?? 0) * 10} variant={estilo.barra} aria-label={rotulo} />
    </div>
  );
}

function CardComparacao({
  titulo,
  imagem,
  notaGeral,
  destaqueGeral,
  criterios,
}: CardComparacaoProps) {
  const estiloGeral = ESTILOS[destaqueGeral];
  const tamanhoGeral = destaqueGeral === 'destaque' ? 'fs-1' : 'fs-3';

  return (
    <Card border="light" bg="transparent" text="white" className="rounded-4 h-100 overflow-hidden">
      <Ratio aspectRatio="4x3">
        <Card.Img className="object-fit-contain p-2" src={imagem} alt={titulo} />
      </Ratio>
      <Card.Body className="p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <Card.Title as="h3" className="m-0 fs-5">
            {titulo}
          </Card.Title>
          <div className="text-end">
            <small className="d-block text-uppercase">Nota geral</small>
            <span className={`${estiloGeral.cor} ${tamanhoGeral}`}>{formatarNota(notaGeral)}</span>
          </div>
        </div>
        <Stack gap={3}>
          {criterios.map((criterio) => (
            <LinhaNota key={criterio.rotulo} {...criterio} />
          ))}
        </Stack>
      </Card.Body>
    </Card>
  );
}

export default CardComparacao;
