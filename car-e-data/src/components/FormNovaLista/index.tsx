import useListas from '../../hooks/useListas';
import type { ListaModelos } from '../../types/lista';
import FormNomeLista from '../FormNomeLista';

interface FormNovaListaProps {
  aoCriar?: (lista: ListaModelos) => void;
}

export default function FormNovaLista({ aoCriar }: FormNovaListaProps) {
  const { criarLista } = useListas();

  return (
    <FormNomeLista
      rotuloCampo="Nome da nova lista"
      rotuloBotao="Criar"
      aoEnviar={criarLista}
      aoSucesso={aoCriar}
      limparAoSucesso
    />
  );
}
