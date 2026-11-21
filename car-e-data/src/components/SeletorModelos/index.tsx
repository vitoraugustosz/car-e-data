import { useId, useState } from 'react';
import type { ChangeEvent } from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Stack from 'react-bootstrap/Stack';
import type { Marca } from '../../types/carro';

interface SeletorModelosProps {
  marcas: Marca[];
  /** Recebe o id do modelo escolhido, ou texto vazio quando nenhum modelo está escolhido. */
  aoSelecionar: (modeloId: string) => void;
}

function SeletorModelos({ marcas, aoSelecionar }: SeletorModelosProps) {
  const idBase = useId();
  const [marcaId, setMarcaId] = useState<string>('');
  const [modeloId, setModeloId] = useState<string>('');

  const marca = marcas.find((item) => item.id === marcaId);

  function trocarMarca(evento: ChangeEvent<HTMLSelectElement>): void {
    setMarcaId(evento.target.value);
    setModeloId('');
    aoSelecionar('');
  }

  function trocarModelo(evento: ChangeEvent<HTMLSelectElement>): void {
    setModeloId(evento.target.value);
    aoSelecionar(evento.target.value);
  }

  return (
    <Stack gap={3}>
      <FloatingLabel controlId={`${idBase}-marca`} label="Marca">
        <Form.Select value={marcaId} onChange={trocarMarca}>
          <option value="">Selecione a marca</option>
          {marcas.map((item) => (
            <option key={item.id} value={item.id}>
              {item.nome}
            </option>
          ))}
        </Form.Select>
      </FloatingLabel>

      <FloatingLabel controlId={`${idBase}-modelo`} label="Modelo">
        <Form.Select value={modeloId} onChange={trocarModelo} disabled={!marca}>
          <option value="">{marca ? 'Selecione o modelo' : 'Selecione a marca primeiro'}</option>
          {marca?.modelos.map((item) => (
            <option key={item.id} value={item.id}>
              {item.nome}
            </option>
          ))}
        </Form.Select>
      </FloatingLabel>
    </Stack>
  );
}

export default SeletorModelos;
