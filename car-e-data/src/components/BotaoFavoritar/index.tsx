import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import useListas from '../../hooks/useListas';
import { existeModeloEmAlgumaLista } from '../../utils/listas';
import ModalListas from '../ModalListas';

interface BotaoFavoritarProps {
  modeloId: string;
}

export default function BotaoFavoritar({ modeloId }: BotaoFavoritarProps) {
  const [modalAberto, setModalAberto] = useState(false);
  const { listas } = useListas();
  const salvo = existeModeloEmAlgumaLista(listas, modeloId);

  return (
    <>
      <Button
        variant={salvo ? 'light' : 'outline-light'}
        aria-pressed={salvo}
        onClick={() => setModalAberto(true)}
      >
        {salvo ? '♥ Salvo' : '♡ Favoritar'}
      </Button>
      <ModalListas
        modeloId={modeloId}
        aberto={modalAberto}
        aoFechar={() => setModalAberto(false)}
      />
    </>
  );
}
