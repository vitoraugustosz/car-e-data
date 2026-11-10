# Avaliação

Avaliação do projeto da disciplina Programação Frontend II.

**Equipe:** 7  
**Integrantes:** Vitor Augusto da Silva e Raul Teodoro  
**Repositório:** `fe2-2026-2-projeto-equipe-7`  
**Projeto:** Car&Data  
**Nota provisória:** 7,7

| etapa         | commit    | data       | entrega    | peso |                   nota |
| ------------- | --------- | ---------- | ---------- | ---: | ---------------------: |
| proposta      | `efcba64` | 14/10/2026 | 17/10/2026 |    — | parcialmente corrigida |
| entrega 1     | `5aa9c0f` | 25/10/2026 | 26/10/2026 |  7,5 |                    6,5 |
| recuperação 1 | `3bb6aee` | 01/11/2026 | 01/11/2026 |  7,5 |                    8,5 |
| entrega 2     | `aef25d1` | 01/11/2026 | 01/11/2026 |  7,5 |                    8,0 |
| recuperação 2 | `88ad04a` | 08/11/2026 | 08/11/2026 |  7,5 |                    9,0 |
| entrega 3     | `b56d7ea` | 08/11/2026 | 08/11/2026 |  7,5 |                    5,7 |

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
