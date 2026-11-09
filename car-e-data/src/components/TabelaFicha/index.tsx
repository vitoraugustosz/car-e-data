import Table from 'react-bootstrap/Table';
import { TEXTO_DADO_INDISPONIVEL, type LinhaFicha } from '../../utils/catalogo';

interface TabelaFichaProps {
  linhas: LinhaFicha[];
}

export default function TabelaFicha({ linhas }: TabelaFichaProps) {
  return (
    <Table variant="dark" responsive className="rounded-3 overflow-hidden mb-0">
      <tbody>
        {linhas.map(({ rotulo, valor }) => (
          <tr key={rotulo}>
            <th scope="row" className="w-50 fw-normal text-white-50">
              {rotulo}
            </th>
            <td className={valor === TEXTO_DADO_INDISPONIVEL ? 'fst-italic text-white-50' : ''}>
              {valor}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
