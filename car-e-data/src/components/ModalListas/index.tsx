import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import Stack from 'react-bootstrap/Stack';
import useListas from '../../hooks/useListas';
import { descreverQuantidade, listaContemModelo } from '../../utils/listas';
import FormNovaLista from '../FormNovaLista';

interface ModalListasProps {
  modeloId: string;
  aberto: boolean;
  aoFechar: () => void;
}

export default function ModalListas({ modeloId, aberto, aoFechar }: ModalListasProps) {
  const { listas, alternarModeloNaLista } = useListas();

  return (
    <Modal show={aberto} onHide={aoFechar} centered>
      <Modal.Header closeButton>
        <Modal.Title as="h2" className="fs-5">
          Salvar em lista
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Stack gap={3}>
          {listas.length === 0 && (
            <p className="text-white-50 mb-0">Você ainda não tem listas. Crie a primeira abaixo.</p>
          )}
          {listas.map((lista) => (
            <Form.Check
              key={lista.id}
              id={`salvar-${lista.id}`}
              type="checkbox"
              label={`${lista.nome} (${descreverQuantidade(lista.modeloIds.length)})`}
              checked={listaContemModelo(lista, modeloId)}
              onChange={() => alternarModeloNaLista(lista.id, modeloId)}
            />
          ))}
          <FormNovaLista aoCriar={(nova) => alternarModeloNaLista(nova.id, modeloId)} />
        </Stack>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="light" onClick={aoFechar}>
          Concluir
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
