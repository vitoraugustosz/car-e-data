import { useEffect, useRef, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { marcas } from '../../data/marcas';
import { filtrarMarcasPorNome } from '../../utils/catalogo';
import { rolarAteElemento } from '../../utils/rolagem';
import IconeBusca from '../IconeBusca';
import './styles.css';

export interface PesquisaCatalogo {
  marcaId: string;
  modeloId?: string;
}

interface BuscaCatalogoProps {
  aoPesquisar: (pesquisa: PesquisaCatalogo) => void;
}

export default function BuscaCatalogo({ aoPesquisar }: BuscaCatalogoProps) {
  const [termo, setTermo] = useState('');
  const [marcaId, setMarcaId] = useState<string | null>(null);
  const [modeloId, setModeloId] = useState<string | null>(null);
  const secaoModelosRef = useRef<HTMLElement>(null);

  const marcasVisiveis = filtrarMarcasPorNome(termo);
  const marcaSelecionada = marcas.find((marca) => marca.id === marcaId);

  // Ao escolher uma marca, leva o usuário até a lista de modelos, logo abaixo dos ícones.
  useEffect(() => {
    if (marcaId) rolarAteElemento(secaoModelosRef.current);
  }, [marcaId]);

  function aoDigitar(novoTermo: string) {
    setTermo(novoTermo);

    // Se a marca escolhida deixou de aparecer na busca, a seleção é desfeita.
    if (marcaId && !filtrarMarcasPorNome(novoTermo).some((marca) => marca.id === marcaId)) {
      setMarcaId(null);
      setModeloId(null);
    }
  }

  function alternarMarca(id: string) {
    setModeloId(null);
    setMarcaId(marcaId === id ? null : id);
  }

  function alternarModelo(id: string) {
    setModeloId(modeloId === id ? null : id);
  }

  return (
    <section aria-labelledby="busca-catalogo-titulo" className="busca-catalogo">
      <h3 id="busca-catalogo-titulo" className="fs-6 text-uppercase text-white-50">
        Buscar no catálogo
      </h3>

      <InputGroup>
        <InputGroup.Text className="busca-catalogo__lupa">
          <IconeBusca />
        </InputGroup.Text>
        <Form.Control
          type="search"
          value={termo}
          onChange={(evento) => aoDigitar(evento.target.value)}
          placeholder="Buscar por marca"
          aria-label="Buscar por marca"
        />
      </InputGroup>

      {marcasVisiveis.length > 0 ? (
        <ul className="busca-catalogo__marcas">
          {marcasVisiveis.map((marca) => (
            <li key={marca.id}>
              <button
                type="button"
                className="busca-catalogo__marca"
                aria-pressed={marca.id === marcaId}
                onClick={() => alternarMarca(marca.id)}
              >
                <span className="busca-catalogo__icone">
                  <img src={marca.logo} alt="" loading="lazy" />
                </span>
                <span className="busca-catalogo__nome">{marca.nome}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p role="status" className="mt-3 mb-0 small text-white-50">
          Nenhuma marca encontrada.
        </p>
      )}

      {marcaSelecionada && (
        <section
          ref={secaoModelosRef}
          aria-labelledby="busca-modelos-titulo"
          className="busca-catalogo__modelos"
        >
          <h4 id="busca-modelos-titulo" className="fs-6 text-uppercase text-white-50">
            Modelos {marcaSelecionada.nome}
          </h4>

          <Button
            variant="light"
            className="w-100 rounded-pill fw-semibold"
            onClick={() =>
              aoPesquisar({
                marcaId: marcaSelecionada.id,
                modeloId: modeloId ?? undefined,
              })
            }
          >
            Pesquisar
          </Button>
          <p className="mt-2 mb-3 small text-white-50">
            Se quiser, escolha um modelo para ir direto à página dele.
          </p>

          <ul className="busca-catalogo__lista-modelos">
            {marcaSelecionada.modelos.map((modelo) => (
              <li key={modelo.id}>
                <button
                  type="button"
                  className="busca-catalogo__modelo"
                  aria-pressed={modelo.id === modeloId}
                  onClick={() => alternarModelo(modelo.id)}
                >
                  {modelo.nome}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}
