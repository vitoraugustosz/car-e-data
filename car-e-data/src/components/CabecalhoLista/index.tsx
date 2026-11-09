import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Stack from 'react-bootstrap/Stack';
import { useNavigate } from 'react-router';
import useListas from '../../hooks/useListas';
import type { ListaModelos } from '../../types/lista';
import { descreverQuantidade } from '../../utils/listas';
import FormNomeLista from '../FormNomeLista';
import ModalConfirmarExclusao from '../ModalConfirmarExclusao';

interface CabecalhoListaProps {
  lista: ListaModelos;
}

export default function CabecalhoLista({ lista }: CabecalhoListaProps) {
  const [editando, setEditando] = useState(false);
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false);
  const { renomearLista, removerLista } = useListas();
  const navegar = useNavigate();

  function excluir(): void {
    removerLista(lista.id);
    navegar('/listas');
  }

  return (
    <header className="mb-4">
      {editando ? (
        <FormNomeLista
          rotuloCampo="Nome da lista"
          rotuloBotao="Salvar"
          nomeInicial={lista.nome}
          aoEnviar={(nome) => renomearLista(lista.id, nome)}
          aoSucesso={() => setEditando(false)}
          aoCancelar={() => setEditando(false)}
        />
      ) : (
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <h1 className="fs-2 m-0">{lista.nome}</h1>
          <Stack direction="horizontal" gap={2} className="flex-grow-0">
            <Button size="sm" variant="outline-light" onClick={() => setEditando(true)}>
              Renomear
            </Button>
            <Button size="sm" variant="outline-danger" onClick={() => setConfirmandoExclusao(true)}>
              Excluir lista
            </Button>
          </Stack>
        </div>
      )}
      <p className="text-white-50 mt-2 mb-0">
        {descreverQuantidade(lista.modeloIds.length)} · ordenados pela nota geral
      </p>
      <ModalConfirmarExclusao
        aberto={confirmandoExclusao}
        titulo="Excluir lista"
        mensagem={`Tem certeza que deseja excluir a lista "${lista.nome}"? Os modelos não serão apagados do catálogo.`}
        aoConfirmar={excluir}
        aoFechar={() => setConfirmandoExclusao(false)}
      />
    </header>
  );
}

