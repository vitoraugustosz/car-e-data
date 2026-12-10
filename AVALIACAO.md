# Avaliação

Avaliação do projeto da disciplina Programação Frontend II.

**Equipe:** 7  
**Integrantes:** Vitor Augusto da Silva e Raul Teodoro  
**Repositório:** `fe2-2026-2-projeto-equipe-7`  
**Projeto:** Car&Data  
**Nota final:** Vitor 8,3; Raul 7,9

| etapa          | commit    | data       | entrega    | peso |                   nota |
| -------------- | --------- | ---------- | ---------- | ---: | ---------------------: |
| proposta       | `efcba64` | 14/10/2026 | 17/10/2026 |    — | parcialmente corrigida |
| entrega 1      | `5aa9c0f` | 25/10/2026 | 26/10/2026 |  7,5 |                    6,5 |
| recuperação 1  | `3bb6aee` | 01/11/2026 | 01/11/2026 |  7,5 |                    8,5 |
| entrega 2      | `aef25d1` | 01/11/2026 | 01/11/2026 |  7,5 |                      8 |
| recuperação 2  | `88ad04a` | 08/11/2026 | 08/11/2026 |  7,5 |                      9 |
| entrega 3      | `b56d7ea` | 08/11/2026 | 08/11/2026 |  7,5 |                    5,7 |
| recuperação 3  | `dabc44c` | 15/11/2026 | 15/11/2026 |  7,5 |                    8,5 |
| entrega 4      | `dabc44c` | 15/11/2026 | 15/11/2026 |  7,5 |                      5 |
| recuperação 4  | `dc0c718` | 25/11/2026 | 25/11/2026 |  7,5 |                      9 |
| entrega final  | `dc0c718` | 25/11/2026 | 25/11/2026 |   40 |                    8,9 |
| apresentação   | —         | 27/11/2026 | 27/11/2026 |   10 |                     10 |
| defesa — Vitor | —         | 04/12/2026 | 04/12/2026 |   20 |                    5,5 |
| defesa — Raul  | —         | 04/12/2026 | 04/12/2026 |   20 |                    3,5 |

## Proposta

**Resultado:** APROVADA COM RESSALVAS  
**Prazo para correção:** 18/10/2026  
**Escopo:** DEVE SER REDUZIDO

### Avaliação

- A proposta cobria catálogo, comparação, persistência, API e testes.
- Faltava entidade com CRUD explícito e havia excesso de fontes e funcionalidades.

### Correções exigidas

- Definir entidade editável com CRUD.
- Incluir feedback de sucesso.
- Tornar a FIPE a API principal.
- Reduzir modelos/fontes e explicitar contexto e estilos.

### Correção da proposta

**Resultado:** PARCIALMENTE CORRIGIDA

- A FIPE foi definida como API principal e as demais fontes ficaram opcionais.
- Perfil, favoritos e listas foram descritos como entidades editáveis.
- Ainda falta explicitar melhor a Context API e o CRUD completo das listas.

## Entrega 1

**Prazo da entrega:** 25/10/2026  
**Data da entrega:** 26/10/2026  
**Commit avaliado:** `5aa9c0f`  
**Nota:** 6,5

### Rubrica aplicada

| critério                                    | pontos possíveis | pontos obtidos |
| ------------------------------------------- | ---------------: | -------------: |
| correção da proposta                        |              2,0 |            1,5 |
| estrutura inicial de páginas e componentes  |              4,5 |            3,0 |
| documentação do planejamento no README      |              2,5 |            1,5 |
| configuração mínima e organização da equipe |              1,0 |            0,5 |
| **Total**                                   |         **10,0** |        **6,5** |

### Requisitos da etapa

- A estrutura de páginas e componentes está presente e sem arquivos vazios.
- O `car-e-data/README.md`, no diretório executável do projeto, permanece com o conteúdo padrão do template do Vite.
- O README e `CONTRIBUICOES.md` estão presentes.
- Faltam instruções completas e tipagem estrita.

### Recuperação

**Prazo da recuperação:** 01/11/2026
**Data da entrega de recuperação:** 01/11/2026

**Issue:** [#1 — Recuperação — entrega intermediária 1](https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-7/issues/1)
**Commit avaliado:** `3bb6aee`
**Nota após recuperação:** 8,5

- O README padrão foi removido, as instruções foram ampliadas, `strict` foi habilitado, Prettier foi adicionado e `CONTRIBUICOES.md` passou a registrar os commits. A documentação atende aos critérios desta etapa;
- A estrutura principal existe, mas permanece limitada.
- Páginas/componentes previstos para perfil, modelo e listas não estavam presentes na estrutura avaliada.

| critério                                    | pontos possíveis | pontos obtidos |
| ------------------------------------------- | ---------------: | -------------: |
| correção da proposta                        |              2,0 |            2,0 |
| estrutura inicial de páginas e componentes  |              4,5 |            3,0 |
| documentação do planejamento no README      |              2,5 |            2,5 |
| configuração mínima e organização da equipe |              1,0 |            1,0 |
| **Total**                                   |         **10,0** |        **8,5** |

## Entrega 2

**Prazo da entrega:** 01/11/2026  
**Data da entrega:** 01/11/2026  
**Commit avaliado:** `aef25d1`  
**Nota:** 4,5

### Rubrica aplicada

| critério                               | pontos possíveis | pontos obtidos |
| -------------------------------------- | ---------------: | -------------: |
| telas principais previstas na proposta |              4,0 |            0,5 |
| navegação entre as telas               |              1,5 |            1,5 |
| componentização da interface           |              1,5 |            1,0 |
| estilo com biblioteca e responsividade |              1,5 |            0,5 |
| README e `CONTRIBUICOES.md`            |              1,5 |            1,0 |
| **Total**                              |         **10,0** |        **4,5** |

### Requisitos da etapa

- A aplicação não abre no commit avaliado: `CarrosselMarca` importa `hooks/useScrollHorizontal`, arquivo que não está no repositório.
- Há componentes de navegação, destaque e carrossel, mas eles não puderam ser avaliados em execução.
- O README não informa as funcionalidades implementadas.

### Pontos a corrigir

- Antes de entregar, confira com `git status` se todos os arquivos foram versionados; o hook que impediu a aplicação de abrir ficou de fora do commit avaliado.
- Cuide com a componentização:
  - `Menu` duplica a função de `OffCanva` e não é usado; remova-o.
  - `Comparativo` é exportado dentro de um objeto (`export default { Comparativo }`), o que impede seu uso como componente; exporte a função diretamente.
  - `HeroImage` fixa o nome do projeto no título; receba-o por prop.
  - As duas setas de `CarrosselMarca` mudam apenas a direção, o rótulo e o símbolo; extraia um componente de seta.
- Cuide com as boas práticas:
  - `data/marcas.ts` e `Home` usam caminhos como `src/assets/...`, que não funcionam na versão de produção; importe as imagens ou use a pasta `public`.
  - Parte dos modelos aponta apenas para a pasta `src/assets/modelos/`, sem uma imagem, e `ford-ecosport` não tem extensão.
  - `index.html` carrega `react-bootstrap@next` por CDN, o que gera erro no console; o pacote já está instalado, então remova o script.

### Recuperação 2

**Prazo da recuperação:** 08/11/2026
**Data da entrega recuperação:** 08/11/2026
**Issue:** [#2 — Recuperação da Entrega 2](https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-7/issues/2)
**Commit avaliado:** `88ad04a`
**Nota:** 9,0

| critério                               | pontos possíveis | pontos obtidos |
| -------------------------------------- | ---------------: | -------------: |
| telas principais previstas na proposta |              4,0 |            3,5 |
| navegação entre as telas               |              1,5 |            1,5 |
| componentização da interface           |              1,5 |            1,5 |
| estilo com biblioteca e responsividade |              1,5 |            1,5 |
| README e `CONTRIBUICOES.md`            |              1,5 |            1,0 |
| **Total**                              |         **10,0** |        **9,0** |

### Comentários

- A recuperação corrigiu telas de modelo, comparativo e listas, componentização e responsividade, mas deixou pendências da issue: `Menu` não utilizado, setas duplicadas no carrossel, imagens ausentes, CDN `react-bootstrap@next` e referência sem arquivo para `fiat-strada`.
- Remover o componente `Menu` não utilizado.
- Extrair um componente comum para as setas do carrossel.
- Corrigir os assets ausentes e a referência sem arquivo de `fiat-strada`.
- Remover o CDN `react-bootstrap@next`, pois a dependência já está instalada no projeto.

## Entrega 3

**Prazo da entrega:** 08/11/2026
**Commit avaliado:** `b56d7ea`
**Nota:** 5,7

E3 implementou detalhes, listas, favoritos e estruturas de comparação, mas manteve o provider vazio e deixou rotas importantes comentadas. A API FIPE está prevista para etapa posterior e não foi considerada nesta entrega.

O commit `b99fbd7` registrado anteriormente não existe no clone nem no reflog. A auditoria foi feita no snapshot rastreável `b56d7ea`, correspondente ao estado da E3 antes da recuperação posterior `88ad04a`.

### Rubrica aplicada

| critério                                                             | pontos possíveis | pontos obtidos |
| -------------------------------------------------------------------- | ---------------: | -------------: |
| funcionalidades principais da modalidade implementadas e funcionando |              3,0 |            1,8 |
| roteamento e navegação entre páginas                                 |              2,0 |            1,3 |
| gerenciamento de estado local e via contexto                         |              2,5 |            0,6 |
| hooks personalizados                                                 |              2,0 |            1,5 |
| README e `CONTRIBUICOES.md`                                          |              0,5 |            0,5 |
| **Total**                                                            |         **10,0** |        **5,7** |

### Conferência das contribuições

Não há seção de E3 em `CONTRIBUICOES.md`. O hash `b99fbd7` registrado anteriormente não existe no clone nem no reflog; o snapshot rastreável usado foi `b56d7ea`, cujo diff isolado não comprova todas as funcionalidades descritas.

### Pontos a corrigir

- As rotas de catálogo e comparativo estão presentes, mas as rotas de detalhes e listas permanecem comentadas.
- O provider de listas está vazio e não é montado; perfil, comparação efetiva, filtros completos e estados de carregamento/erro não foram implementados. A API FIPE não era requisito desta etapa.
- Corrigir o registro do commit da E3 e documentar os commits e responsáveis da etapa.
- Ativar o `ListasProvider` e as rotas de detalhes e listas individuais.
- Implementar comparação funcional, filtros, perfil e estados de carregamento e erro.
- Corrigir assets ausentes, remover o CDN desnecessário e eliminar componentes não utilizados.
- Garantir que todas as imagens referenciadas existam no projeto.

### Recuperação 3

**Prazo da recuperação:** 15/11/2026  
**Data da entrega recuperação:** 15/11/2026  
**Issue:** [#3 — Recuperação — entrega intermediária 3](https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-7/issues/3)  
**Commit avaliado:** `dabc44c`  
**Nota:** 8,5

| critério                                                             | pontos possíveis | pontos obtidos |
| -------------------------------------------------------------------- | ---------------: | -------------: |
| funcionalidades principais da modalidade implementadas e funcionando |              3,0 |            2,0 |
| roteamento e navegação entre páginas                                 |              2,0 |            2,0 |
| gerenciamento de estado local e via contexto                         |              2,5 |            2,5 |
| hooks personalizados                                                 |              2,0 |            1,5 |
| README e `CONTRIBUICOES.md`                                          |              0,5 |            0,5 |
| **Total**                                                            |         **10,0** |        **8,5** |

- `ListasProvider` foi implementado e envolve as rotas, com criar, renomear e remover listas e persistência.
- As rotas de detalhes e listas estão ativas, o CDN foi removido, as imagens foram adicionadas e o perfil abre em um `Offcanvas`.
- `CONTRIBUICOES.md` registra o commit `b56d7ea` e os commits da etapa.
- Como a própria issue informa, a comparação efetiva e os filtros não foram implementados.
- Os hooks não foram citados na issue e mantêm a nota da Entrega 3.

## Entrega 4

**Prazo da entrega:** 15/11/2026  
**Data da entrega:** 15/11/2026  
**Commit avaliado:** `dabc44c`  
**Nota:** 5,0

E4 ampliou o catálogo local e as listas, mas não houve consumo de API.

Testes unitários, tratamento visual de carregamento e erro e validação em tempo de execução dos dados recebidos da API foram transferidos para a entrega final. A nota é o total obtido sobre 7,0, convertido para 10 e arredondado para cima.

### Rubrica aplicada

| critério                                                            | pontos possíveis | pontos obtidos |
| ------------------------------------------------------------------- | ---------------: | -------------: |
| conclusão das funcionalidades mínimas da modalidade                 |              2,0 |            1,5 |
| consumo da API externa, com tipagem e validação dos dados recebidos |              2,0 |            0,0 |
| persistência de dados após recarregar a página                      |              1,0 |            1,0 |
| qualidade do código: scripts `lint` e `format` sem erros            |              1,5 |            1,0 |
| README e `CONTRIBUICOES.md`                                         |              0,5 |            0,0 |
| **Total**                                                           |          **7,0** |        **3,5** |
| **Nota (total ÷ 7 × 10)**                                           |         **10,0** |        **5,0** |

- Nenhum arquivo de `src` faz requisições: os dados vêm de `src/data/marcas.ts`, que traz o comentário “ainda não aplicamos a API”.
- O README descreve `src/services/fipe.ts` e `src/types/fipe.ts` como prontos, mas esses arquivos não existem no commit avaliado nem em outra branch.
- Listas (criar, renomear e remover), favoritos e perfil persistem no `localStorage` com validação.
- Falta busca ou filtro.
- `npm run lint` passa, mas `prettier --check .` aponta 27 arquivos, inclusive em `src`.
- O README descreve arquivos inexistentes, e `CONTRIBUICOES.md` lista commits sem separá-los por entrega.

### Conferência das contribuições

Os commits da etapa são de Vitor (18, com os nomes `vitoraugustosz`, `AugSZ` e `Vitor Augusto`) e Raul (3).

### Pontos a corrigir

- Implementar o consumo da API da FIPE, com tipagem dos dados recebidos.
- Implementar busca ou filtro no catálogo.
- Executar `npm run format`.
- Manter o README coerente com o código e organizar `CONTRIBUICOES.md` por entrega.

### Recuperação 4

**Prazo da recuperação:** 25/11/2026  
**Data da entrega recuperação:** 25/11/2026  
**Issue:** [#5 — Recuperação — entrega intermediária 4](https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-7/issues/5)  
**Commit avaliado:** `dc0c718`  
**Nota:** 9,0

| critério                                                            | pontos possíveis | pontos obtidos |
| ------------------------------------------------------------------- | ---------------: | -------------: |
| conclusão das funcionalidades mínimas da modalidade                 |              2,0 |            2,0 |
| consumo da API externa, com tipagem e validação dos dados recebidos |              2,0 |            2,0 |
| persistência de dados após recarregar a página                      |              1,0 |            1,0 |
| qualidade do código: scripts `lint` e `format` sem erros            |              1,5 |            1,0 |
| README e `CONTRIBUICOES.md`                                         |              0,5 |           0,25 |
| **Total**                                                           |          **7,0** |       **6,25** |
| **Nota (total ÷ 7 × 10)**                                           |         **10,0** |        **9,0** |

- `services/fipe.ts` consulta a fipe.api.br, lê a resposta como `unknown` e a valida antes do uso; `useMercadoFipe` alimenta `ModeloInfo`, `Lista` e `Comparativo`.
- `BuscaCatalogo` filtra marcas e modelos por nome.
- `npm run build` e `npm run lint` passam, mas `prettier --check .` aponta 7 arquivos em `src`.
- O README ficou coerente com o código, mas `CONTRIBUICOES.md` continua listando commits sem separá-los por entrega.
- Os commits `d92d261` e `542f7db`, enviados em 26/11, após o prazo, não foram avaliados.

#### Pontos a corrigir

- Executar `npm run format`.
- Organizar `CONTRIBUICOES.md` por entrega.

## Entrega final

**Prazo da entrega:** 25/11/2026  
**Data da entrega:** 25/11/2026  
**Commit avaliado:** `dc0c718`  
**Nota:** 8,9

O commit avaliado é o mesmo da Recuperação 4, enviado às 23:59:45: API da FIPE, busca, notas, comparativo e testes. Os commits `d92d261` e `542f7db`, enviados em 26/11, após o prazo, não foram avaliados. `npm run build` e `npm run lint` passam, mas `prettier --check .` aponta 7 arquivos. Os 13 testes de 4 arquivos passam.

### Rubrica aplicada

| critério                                                            | pontos possíveis | pontos obtidos |
| ------------------------------------------------------------------- | ---------------: | -------------: |
| funcionamento completo da aplicação e coerência com o tema aprovado |                3 |              3 |
| atendimento aos requisitos técnicos do projeto                      |              2,5 |            2,3 |
| atendimento às funcionalidades mínimas da modalidade escolhida      |                2 |              2 |
| qualidade do código                                                 |                2 |            1,3 |
| README completo e `CONTRIBUICOES.md`                                |              0,5 |            0,3 |
| **Total**                                                           |           **10** |        **8,9** |

### Requisitos da etapa

- O catálogo de marcas e modelos tem busca, e a página do modelo mostra ficha, história, nota e preço da FIPE.
- O comparativo confronta dois modelos por critério.
- Listas podem ser criadas, renomeadas e removidas, e os modelos podem ser adicionados, removidos e favoritados.
- A resposta da FIPE é lida como `unknown` e validada antes do uso; listas, favoritos e perfil persistem no `localStorage`, com validação.

### Pontos a corrigir

- **Responsividade (−0,2):** em 320px, nas páginas `/listas`, `/comparativo` e `/modelo/:id`, a logo da navbar ultrapassa a largura da tela e gera rolagem horizontal de 35px.
- **Qualidade do código (−0,7):**
  - `ModeloInfo` mantém um `console.log` (linha 23).
  - `prettier --check .` aponta 7 arquivos em `src`, como na Recuperação 4.
  - O comentário de `services/fipe.ts` ainda diz que o cliente “ainda não é usado pelas telas”.
  - `.env.example` contém um token pessoal da FIPE; remova-o do arquivo e gere um novo token, pois o atual ficou público no histórico.
- **Documentação (−0,2):** `CONTRIBUICOES.md` continua listando commits sem separá-los por entrega, como apontado na Entrega 4 e na Recuperação 4.

### Conferência das contribuições

Os commits desde a Entrega 4 são de Vitor (22, como `vitoraugustosz` e “Vitor Augusto”) e Raul (9).

## Apresentação

- **Data:** 27/11/2026
- **Nota:** 10

## Defesa do projeto

### Vitor

  - **Pergunta 1:** Descreva o que você sabe sobre Roteamento em React e apresente um exemplo no seu projeto.
  - **Resposta esperada:** Em uma SPA, o servidor entrega uma única página, e o roteamento associa cada URL a um componente no próprio navegador, sem recarregar a página. Com o React Router, o `BrowserRouter` acompanha a URL, o `Routes` escolhe a `Route` correspondente e renderiza o seu `element`; a rota `*` atende os endereços que não correspondem a nenhuma outra. Rotas podem ser aninhadas em uma rota de layout, que mostra a página filha no `Outlet`. Parâmetros de rota (`:modeloId`) são lidos com `useParams`; `Link` navega quando o usuário clica, e `useNavigate`, por código, depois de uma ação. Cada tela ganha um endereço, que funciona com Voltar, recarregamento e links diretos. No projeto, `App.tsx` define a Home em `/` e, dentro da rota de layout `LayoutComBarra` (que mostra a `NavComLogo` e o `Outlet`), as rotas `/modelo/:modeloId`, `/comparativo`, `/listas`, `/listas/:listaId` e `*`, com o `NotFound`. `ModeloInfo` e `Lista` leem o parâmetro com `useParams` e mostram o `NotFound` se ele não existe; o `CardModelo` usa `Link` para `/modelo/:id`, e a `CabecalhoLista` usa `useNavigate` para voltar a `/listas` depois de excluir uma lista.
  - **Nota:** 8

  - **Pergunta 2:** No `Comparativo`, por que `selecionar` usa `map` para criar um novo array em vez de fazer `atuais[posicao] = modeloId`? Por que os modelos escolhidos são buscados pelo id, e não guardados no estado?
  - **Resposta esperada:** O `map` devolve um novo array com a posição trocada, sem alterar o anterior. `atuais[posicao] = modeloId` modificaria o array do estado; devolvido o mesmo array, o React compara a referência, conclui que nada mudou e pode não renderizar de novo. Guardar só os ids mantém uma única fonte de verdade: os dados do modelo ficam no catálogo (`marcas`), e `buscarModeloPorId` sempre devolve a versão atual (incluindo os códigos FIPE); o estado fica pequeno e não há cópias que possam ficar desatualizadas.
- **Nota:** 3

### Raul

  - **Pergunta 1:** Descreva o que você sabe sobre Componentes em React e apresente um exemplo no seu projeto.
  - **Resposta esperada:** Um componente é uma função que recebe props e retorna JSX, descrevendo uma parte da interface; o nome começa com letra maiúscula, e componentes são combinados (um dentro do outro) para formar as telas. As props passam dados e funções de pai para filho e não são alteradas pelo filho; eventos sobem por funções recebidas em props (como `aoRemover` ou `aoConfirmar`). Uma prop do tipo `ReactNode`, como `children`, permite que o componente receba JSX pronto. Com props, o mesmo componente é reutilizado em situações diferentes, e em listas cada item precisa de uma `key`. No projeto, o `CardModelo` recebe `modelo`, `className` e `acoes` (um `ReactNode`): no carrossel da Home é usado só com o modelo, e o `CardModeloLista` o reutiliza passando em `acoes` a posição, a nota e o botão Remover, que chama `aoRemover`. O `ModalConfirmarExclusao` recebe `aberto`, `titulo`, `mensagem`, `aoConfirmar` e `aoFechar` e não sabe o que está sendo excluído: a `CabecalhoLista` o usa para confirmar a exclusão da lista.
  - **Nota:** 7

  - **Pergunta 2:** Em `useScrollHorizontal`, por que `faixaRef` é um `useRef`, e não um estado? O que `useCallback` garante para as funções de rolagem?
  - **Resposta esperada:** `faixaRef` guarda a referência ao elemento do DOM que rola; o React a preenche ao montar e nada na tela depende dela. Um `ref` não provoca renderização e é lido na hora do clique, enquanto um estado causaria renderizações desnecessárias e só teria o valor na renderização seguinte. O `useCallback` mantém as mesmas referências de `rolar`, `rolarParaEsquerda` e `rolarParaDireita` entre renderizações, para que componentes ou efeitos que as recebem não sejam refeitos sem necessidade.
- **Nota:** 0
