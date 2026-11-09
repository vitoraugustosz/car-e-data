import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import type { ListaModelos, ResultadoLista } from '../../types/lista';

interface FormNomeListaProps {
  rotuloCampo: string;
  rotuloBotao: string;
  aoEnviar: (nome: string) => ResultadoLista;
  aoSucesso?: (lista: ListaModelos) => void;
  aoCancelar?: () => void;
  nomeInicial?: string;
  limparAoSucesso?: boolean;
}

export default function FormNomeLista({
  rotuloCampo,
  rotuloBotao,
  aoEnviar,
  aoSucesso,
  aoCancelar,
  nomeInicial = '',
  limparAoSucesso = false,
}: FormNomeListaProps) {
  const [nome, setNome] = useState(nomeInicial);
  const [erro, setErro] = useState<string>();

  function trocarNome(evento: ChangeEvent<HTMLInputElement>): void {
    setNome(evento.target.value);
    setErro(undefined);
  }

  function enviar(evento: FormEvent<HTMLFormElement>): void {
    evento.preventDefault();

    const resultado = aoEnviar(nome);
    if ('erro' in resultado) {
      setErro(resultado.erro);
      return;
    }

    if (limparAoSucesso) setNome('');
    aoSucesso?.(resultado.lista);
  }

  return (
    <Form onSubmit={enviar} noValidate>
      <InputGroup hasValidation>
        <Form.Control
          value={nome}
          onChange={trocarNome}
          placeholder={rotuloCampo}
          aria-label={rotuloCampo}
          isInvalid={erro !== undefined}
        />
        <Button type="submit" variant="light">
          {rotuloBotao}
        </Button>
        {aoCancelar && (
          <Button type="button" variant="outline-light" onClick={aoCancelar}>
            Cancelar
          </Button>
        )}
        <Form.Control.Feedback type="invalid">{erro}</Form.Control.Feedback>
      </InputGroup>
    </Form>
  );
}
