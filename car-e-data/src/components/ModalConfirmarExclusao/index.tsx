import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

interface ModalConfirmarExclusaoProps {
  aberto: boolean;
  titulo: string;
  mensagem: string;
  aoConfirmar: () => void;
  aoFechar: () => void;
}

export default function ModalConfirmarExclusao({
  aberto,
  titulo,
  mensagem,
  aoConfirmar,
  aoFechar,
}: ModalConfirmarExclusaoProps) {
  return (
    <Modal show={aberto} onHide={aoFechar} centered>
      <Modal.Header closeButton>
        <Modal.Title as="h2" className="fs-5">
          {titulo}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>{mensagem}</Modal.Body>
      <Modal.Footer>
        <Button variant="outline-light" onClick={aoFechar}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={aoConfirmar}>
          Excluir
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
