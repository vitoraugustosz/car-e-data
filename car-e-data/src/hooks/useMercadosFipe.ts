import { useEffect, useState } from 'react';
import { buscarHistoricoPorCodigoFipe } from '../services/fipe';
import type { Modelo } from '../types/carro';
import type { MercadosPorModelo, ReferenciaMercado } from '../types/nota';
import { referenciaMercadoDoHistorico } from '../utils/fipe';

interface EstadoMercados {
  mercados: MercadosPorModelo;
  carregando: boolean;
  falhas: number;
}

async function consultarMercado(modelo: Modelo): Promise<ReferenciaMercado | undefined> {
  if (!modelo.codigoFipe || !modelo.anoFipe) return undefined;
  const veiculo = await buscarHistoricoPorCodigoFipe(modelo.codigoFipe, modelo.anoFipe);
  return referenciaMercadoDoHistorico(veiculo.priceHistory);
}

function reunirMercados(
  modelos: Modelo[],
  resultados: PromiseSettledResult<ReferenciaMercado | undefined>[],
): Pick<EstadoMercados, 'mercados' | 'falhas'> {
  const mercados: MercadosPorModelo = {};
  let falhas = 0;

  resultados.forEach((resultado, indice) => {
    if (resultado.status === 'rejected') {
      falhas += 1;
      return;
    }
    mercados[modelos[indice].id] = resultado.value;
  });

  return { mercados, falhas };
}

/** Consulta a FIPE de vários modelos de uma vez. `modelos` deve ter referência estável (useMemo). */
export default function useMercadosFipe(modelos: Modelo[]): EstadoMercados {
  const [estado, setEstado] = useState<EstadoMercados>({
    mercados: {},
    carregando: true,
    falhas: 0,
  });

  useEffect(() => {
    let cancelado = false;

    Promise.allSettled(modelos.map(consultarMercado)).then((resultados) => {
      if (cancelado) return;
      setEstado({ ...reunirMercados(modelos, resultados), carregando: false });
    });

    return () => {
      cancelado = true;
    };
  }, [modelos]);

  return estado;
}