import { useId, useState } from 'react';
import type { ChangeEvent } from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Stack from 'react-bootstrap/Stack';
import type { Marca, Modelo } from '../../types/carro';

interface SeletorModelosProps {
  marcas: Marca[];
}

function textoDaVersao(modelo: Modelo | undefined, quantidadeDeVersoes: number): string {
  if (!modelo) return 'Selecione o modelo primeiro';
  if (quantidadeDeVersoes === 0) return 'Sem versões cadastradas';
  return 'Selecione a versão';
}

function SeletorModelos({ marcas }: SeletorModelosProps) {
  const idBase = useId();
  const [marcaId, setMarcaId] = useState<string>('');
  const [modeloId, setModeloId] = useState<string>('');
  const [versaoId, setVersaoId] = useState<string>('');

  const marca = marcas.find((item) => item.id === marcaId);
  const modelo = marca?.modelos.find((item) => item.id === modeloId);
  const versoes = modelo?.versoes ?? [];

  function trocarMarca(evento: ChangeEvent<HTMLSelectElement>): void {
    setMarcaId(evento.target.value);
    setModeloId('');
    setVersaoId('');
  }

  function trocarModelo(evento: ChangeEvent<HTMLSelectElement>): void {
    setModeloId(evento.target.value);
    setVersaoId('');
  }

  function trocarVersao(evento: ChangeEvent<HTMLSelectElement>): void {
    setVersaoId(evento.target.value);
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

      <FloatingLabel controlId={`${idBase}-versao`} label="Versão">
        <Form.Select value={versaoId} onChange={trocarVersao} disabled={versoes.length === 0}>
          <option value="">{textoDaVersao(modelo, versoes.length)}</option>
          {versoes.map((item) => (
            <option key={item.id} value={item.id}>
              {item.nome}
            </option>
          ))}
        </Form.Select>
      </FloatingLabel>
    </Stack>
  );
}

export default SeletorModelos
