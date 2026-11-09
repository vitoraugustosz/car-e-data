import { useContext } from 'react';
import { ListasContexto } from '../contexts/ListasContexto';
import type { ListasContextoValor } from '../types/lista';

function useListas(): ListasContextoValor {
  const contexto = useContext(ListasContexto);
  if (!contexto) throw new Error('useListas deve ser usado dentro de ListasProvider');
  return contexto;
}

export default useListas;
