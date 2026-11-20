import { useEffect, useState } from 'react';
import { buscarHistoricoPorCodigoFipe } from '../services/fipe';
import type { ReferenciaMercado } from '../types/nota';
import { referenciaMercadoDoHistorico } from '../utils/fipe';

interface EstadoFipe {
  mercado?: ReferenciaMercado;
  carregando: boolean;
  erro?: string;
}

export default function useMercadoFipe(codigoFipe?: string, anoId?: string): EstadoFipe {
  const [estado, setEstado] = useState<EstadoFipe>({
    carregando: Boolean(codigoFipe && anoId),
  });

  useEffect(() => {
    if (!codigoFipe || !anoId) return;
    let cancelado = false;

    buscarHistoricoPorCodigoFipe(codigoFipe, anoId)
      .then((veiculo) => {
        if (cancelado) return;
        const mercado = referenciaMercadoDoHistorico(veiculo.priceHistory);
        setEstado({ mercado, carregando: false });
      })
      .catch((erro: unknown) => {
        if (cancelado) return;
        const mensagem = erro instanceof Error ? erro.message : 'Erro ao consultar a FIPE.';
        setEstado({ carregando: false, erro: mensagem });
      });

    return () => {
      cancelado = true;
    };
  }, [codigoFipe, anoId]);

  return estado;
}