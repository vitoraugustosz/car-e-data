# Car&Data

**Integrantes:** Vitor Augusto da Silva e Raul Teodoro

**Título:** Car&Data - Plataforma de comparação e avaliação de carros usados

**Modalidade:** Aplicação web tradicional

**Repositório:** `IFSC-FE2/fe2-2026-2-projeto-equipe-7`

> As responsabilidades de cada integrante e o histórico de commits estão em [`CONTRIBUICOES.md`](CONTRIBUICOES.md).

## 1. Descrição da aplicação

O Car&Data é uma aplicação web que ajuda pessoas a pesquisar e comparar automóveis usados, com foco em modelos populares no mercado brasileiro. O catálogo reúne fichas técnicas, preço de referência da Tabela FIPE e uma nota de 0 a 10 para cada veículo, de modo que a escolha possa ser feita com base no que cada carro tem de concreto.

O catálogo é mantido pela equipe em arquivos tipados (`src/data`), a partir de fontes documentadas. Informações indisponíveis não são inventadas: quando falta dado para um atributo, a aplicação mostra "—" (ou "Dado não disponível") e esse atributo não entra na pontuação.

### Funcionalidades

1. **Catálogo de veículos:** a página inicial mostra uma fileira por fabricante, com o logo da marca e os cards dos modelos em um carrossel de rolagem horizontal (arrastar, deslizar ou trackpad).
2. **Detalhes do veículo:** página de cada modelo com imagem de destaque, nota geral, história, ficha técnica e preço de referência da FIPE com o mês de consulta. A página mostra estados de carregamento, erro e sucesso da consulta à API.
3. **Busca:** painel de busca no menu lateral da Home. O usuário filtra as marcas pelo nome (ignorando maiúsculas e acentos), escolhe uma marca e vê os modelos dela. O botão **Pesquisar** leva ao carrossel da marca na Home ou, se um modelo foi selecionado, direto à página do modelo.
4. **Comparador de veículos:** o usuário escolhe dois modelos (marca e modelo) e a aplicação mostra um card por carro, lado a lado, com foto, nota geral e barras de nota em seis critérios: preço, custo, manutenção, consumo, desempenho e adequação. Em cada critério, a maior nota aparece em verde e em destaque, e a menor fica em cinza.
5. **Índices e notas:** cada veículo recebe uma nota geral a partir de três índices (custo, manutenção e adequação). A metodologia está em [`car-e-data/docs/COMO-CALCULAR-NOTAS.md`](car-e-data/docs/COMO-CALCULAR-NOTAS.md).
6. **Favoritos e listas (CRUD):** o usuário cria listas, renomeia, exclui (com confirmação) e adiciona ou remove modelos pela página do modelo e pela página da lista. Cada lista mostra seus modelos ordenados pela nota geral. As listas ficam salvas no `localStorage` e continuam disponíveis após recarregar a página. O menu de perfil dá acesso rápido a elas.

### Escopo

Durante o desenvolvimento o escopo foi reduzido em relação à proposta inicial. Não fazem parte da entrega:

- o formulário de perfil do comprador (renda, reserva financeira, trajeto casa-trabalho) e as notas calculadas a partir dele;
- anotações pessoais em cada veículo;
- filtro por faixa de preço;
- as APIs Wikidata e NHTSA vPIC, avaliadas no início e descartadas.

O "perfil" do usuário se resume ao menu lateral com acesso às listas.

## 2. Como instalar e executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) em versão LTS recente (20.19 ou superior, ou 22.12 ou superior)
- npm (já vem com o Node.js)
- Git

### Instalação

```bash
git clone https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-7.git
cd fe2-2026-2-projeto-equipe-7/car-e-data/
npm install
```

O projeto fica na pasta `car-e-data`, então todos os comandos abaixo devem ser executados dentro dela.

### Variáveis de ambiente (opcional)

A consulta à FIPE funciona sem token, mas a API limita as requisições por dia. Para aumentar o limite, copie `.env.example` para `.env` e preencha `VITE_FIPE_TOKEN` com um token próprio. `VITE_FIPE_BASE_URL` só precisa ser alterada se a FIPE mudar o endereço da API. O arquivo `.env` está no `.gitignore` e não deve ser enviado ao repositório.

### Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento (normalmente em `http://localhost:5173`) |
| `npm run build` | Verifica os tipos (`tsc -b`) e gera a versão de produção na pasta `dist` |
| `npm run preview` | Serve localmente a versão gerada pelo `build` |
| `npm run test` | Executa os testes unitários (Vitest) |
| `npm run lint` | Verifica a qualidade do código (ESLint) |
| `npm run format` | Formata o código (Prettier) |
| `npm run format:check` | Apenas verifica se o código está formatado |

### Executar em desenvolvimento

```bash
npm run dev
```

Abra no navegador o endereço mostrado no terminal.

### Gerar a versão de produção

```bash
npm run build
npm run preview
```

### Executar os testes

```bash
npm run test
```

Os testes usam Vitest, jsdom e Testing Library. A configuração está em `vite.config.ts` e `src/setupTests.ts`, e cada arquivo de teste fica ao lado do componente testado (`*.test.tsx`).

| Componente | O que é verificado |
| --- | --- |
| `NotaGeral` | formatação da nota com uma casa decimal, descrição para leitores de tela e traço quando a nota está indisponível |
| `TabelaFicha` | uma linha por item da ficha, destaque dos dados indisponíveis e lista vazia |
| `CardModelo` | imagem, nome, link para a página do modelo, ações extras opcionais e classe adicional |
| `CardComparacao` | dados do card, destaque em verde da maior nota, tom cinza da menor e barra vazia quando falta a nota |

### Verificar a qualidade do código (lint) e formatar

```bash
npm run lint
npm run format
```

## 3. Organização e estrutura do projeto

```
fe2-2026-2-projeto-equipe-7
├───CONTRIBUICOES.md       contribuições de cada integrante e histórico de commits
├───README.md
└───car-e-data
    ├───docs/              documentação do cálculo das notas
    ├───scripts/           script para descobrir os códigos FIPE dos modelos
    ├───public/
    │   ├───marcas/        logos das fabricantes
    │   ├───modelos/       imagens padronizadas dos modelos nos cards
    │   └───hero/          imagens de destaque das páginas de modelo
    │
    ├───src
    │   ├───components/    componentes reutilizáveis
    │   │   ├───BarradeNavegacao/    barra da home, com menu lateral e botão de perfil
    │   │   ├───NavComLogo/          barra das demais páginas, com o logo
    │   │   ├───BuscaCatalogo/       painel de busca por marca e modelo
    │   │   ├───IconeBusca/          ícone de lupa
    │   │   ├───BotaoPerfil/         menu de perfil (Offcanvas) com acesso às listas
    │   │   ├───HeroImage/           imagem de destaque
    │   │   ├───CarrosselMarca/      fileira de uma fabricante com os cards dos modelos
    │   │   ├───CardModelo/          card clicável que leva à página do modelo
    │   │   ├───TabelaFicha/         tabela da ficha técnica
    │   │   ├───NotaGeral/           exibição da nota geral
    │   │   ├───SeletorModelos/      seleção de marca e modelo no comparativo
    │   │   ├───CardComparacao/      card de um carro no comparativo, com as barras de nota
    │   │   ├───BotaoFavoritar/      botão que abre o modal de listas
    │   │   ├───ModalListas/         modal para salvar o modelo em listas
    │   │   ├───CabecalhoLista/      título, renomear e excluir lista
    │   │   ├───CardModeloLista/     card do modelo dentro de uma lista
    │   │   ├───ListaDeListas/       conjunto de listas do usuário
    │   │   ├───FormNovaLista/       formulário de nova lista
    │   │   ├───FormNomeLista/       formulário de nome de lista
    │   │   └───ModalConfirmarExclusao/   confirmação ao excluir uma lista
    │   │
    │   ├───contexts/      contexto das listas (ListasContexto e ListasProvider)
    │   ├───data/          catálogo, notas, códigos FIPE e itens de menu
    │   ├───hooks/         hooks personalizados
    │   ├───pages/         uma por rota
    │   │   ├───Home/
    │   │   ├───ModeloInfo/
    │   │   ├───Comparativo/
    │   │   ├───MinhasListas/
    │   │   ├───Lista/
    │   │   └───NotFound/
    │   │
    │   ├───services/      chamadas à API da FIPE e cache
    │   ├───types/         interfaces e tipos
    │   ├───utils/         notas, catálogo, listas, FIPE, rolagem e armazenamento
    │   ├───App.tsx        definição das rotas
    │   ├───main.tsx       ponto de entrada
    │   └───setupTests.ts  configuração dos testes
    │
    ├─── index.html
    ├─── tsconfig.json
    ├─── package.json
    └─── vite.config.ts
```

### Páginas e rotas

| Rota | Página | O que mostra |
| --- | --- | --- |
| `/` | Home | Imagem de destaque e um carrossel de modelos por fabricante |
| `/modelo/:modeloId` | Modelo | História, ficha, nota geral, preço FIPE e botão de favoritar |
| `/comparativo` | Comparativo | Seleção de dois modelos e cards com as notas lado a lado |
| `/listas` | Minhas listas | Todas as listas do usuário e formulário de nova lista |
| `/listas/:listaId` | Lista | Modelos da lista, ordenados pela nota geral |
| `*` | Não encontrada | Aviso de página inexistente |

O perfil não é uma página: é um menu lateral (Offcanvas) aberto pelo botão "Perfil", presente na barra da home. A busca também fica em um menu lateral, aberto pela lupa ao lado de "Catálogo" ou pelo botão de menu.

#### Percurso do usuário entre as páginas

```mermaid
graph TD
    Home --> Modelo
    Home --> Comparativo
    Home -->|busca| Modelo
    Home --> Perfil
    Perfil --> MinhasListas
    MinhasListas --> Lista
    Lista --> Modelo
    Modelo -->|favoritar| Lista
```

### Protótipos das telas

Protótipos feitos no início do projeto. A tela de perfil com usuário logado e dados pessoais não foi implementada (veja o escopo na seção 1).

![Protótipo da tela home com usuário logado](car-e-data/public/prototipo-tela-home-perfil-logado.jpeg)

![Protótipo da tela comparativo entre modelos](car-e-data/public/prototipo-tela-comparativo.jpeg)

## 4. Funcionalidades implementadas

### Estrutura e configuração

- Projeto criado com Vite, React e TypeScript, com tipagem estrita (`"strict": true`).
- React-Bootstrap e Bootstrap como biblioteca de estilos. O CSS próprio é usado apenas onde o Bootstrap não cobre (imagem de destaque, faixa de rolagem do carrossel, barra de navegação e painel de busca).
- Scripts `dev`, `build`, `test`, `lint` e `format` configurados em `package.json`.
- Interface responsiva, com grid do Bootstrap e tamanhos próprios de cards e logos no celular.

### Catálogo local

- Dados tipados com as interfaces `Marca`, `Modelo`, `FichaTecnica` e `Versao`, em `src/data/marcas.ts`.
- 7 marcas (Fiat, Chevrolet, Volkswagen, Ford, Renault, Peugeot e Citroën) e 33 modelos.

### Consumo da API da FIPE

- Cliente em `src/services/fipe.ts`, com tipos em `src/types/fipe.ts`. As respostas chegam como `unknown` e são validadas e convertidas para tipos próprios, com erro próprio (`ErroFipe`). As consultas ficam em cache durante a sessão.
- `src/utils/fipe.ts` converte o histórico de preços em preço atual e depreciação anual (`ReferenciaMercado`), que alimentam a nota de custo.
- Os códigos FIPE dos modelos ficam em `src/data/fipe.ts` (32 dos 33 modelos têm código; o Renault Laguna não tem). O script `scripts/buscar-codigos-fipe.mjs` foi usado para encontrá-los.
- O hook `useMercadoFipe` consulta um modelo e devolve preço, depreciação, estado de carregamento e erro. Ele é usado na página do modelo e no comparativo. Falhas na consulta não impedem o uso do app: o preço fica indisponível e a página avisa o motivo.

### Notas dos veículos

- O cálculo está em `src/utils/notas.ts` e os dados de cada modelo em `src/data/notas.ts`.
- Os índices de custo (50%), manutenção (25%) e adequação (25%) formam a nota geral por média geométrica. Faltando algum dado, a nota da área aparece como "—".
- Os dados de notas estão preenchidos para 26 dos 33 modelos. Os demais mostram "—".

### Páginas Home e Modelo

- Home com imagem de destaque, título e uma fileira por marca. Cada fileira rola horizontalmente, com encaixe dos cards (*scroll snap*).
- Página do modelo com imagem de destaque (com imagem reserva da marca), nota geral, história, ficha técnica e preço da FIPE com o mês de referência, mais indicadores de carregamento, erro e sucesso.

### Busca

- Painel `BuscaCatalogo` no menu lateral da Home: filtro de marcas por nome sem diferenciar maiúsculas e acentos (`filtrarMarcasPorNome`), seleção de marca e de modelo, e navegação até o carrossel da marca ou até a página do modelo.
- Mensagem quando nenhuma marca é encontrada.

### Página Comparativo

- Seleção em cascata de marca e modelo para cada um dos dois carros.
- Quando os dois modelos estão escolhidos, a página consulta a FIPE (com indicador de carregamento e aviso em caso de erro) e mostra um card por carro, lado a lado (empilhados em telas pequenas), com foto, nota geral e seis barras de nota. A maior nota de cada critério é destacada em verde e em tamanho maior, e a menor fica em cinza.

### Favoritos e listas

- Contexto (`ListasProvider`) com criar, renomear, remover lista e adicionar ou remover modelo de uma lista. Na primeira visita existe uma lista "Favoritos".
- Persistência no `localStorage` por meio do hook `useLocalStorage`, que valida os dados salvos antes de usá-los.
- Validação do nome da lista (vazio, repetido ou com mais de 40 caracteres), com mensagens de erro no campo, e confirmação antes de excluir.
- Modelos de uma lista ordenados pela nota geral, da maior para a menor, com os modelos sem nota ao final.

### Componentização e hooks

- Componentes reutilizáveis listados na seção 3, com props e dados tipados por interfaces.
- Hooks personalizados: `useListas`, `useLocalStorage`, `useMercadoFipe` e `useScrollHorizontal`.
- Roteamento com React Router, com layout compartilhado e página de rota não encontrada.

### Testes

- 13 testes unitários de componentes (`NotaGeral`, `TabelaFicha`, `CardModelo` e `CardComparacao`), executados com `npm run test`.

### Limitações conhecidas

- Não há testes unitários das funções de `src/utils` (cálculo de notas, listas, conversão da FIPE), apenas dos quatro componentes citados.
- Sete modelos ainda não têm dados de notas e mostram "—": Fiat Marea, Volkswagen Gol, Ford Ka, Ford EcoSport, Peugeot 206, Peugeot 106 e Renault Scénic.
- O preço da FIPE de cada modelo é o de uma única versão e um único ano de referência, definidos em `src/data/fipe.ts`.
- As notas de manutenção e adequação são estimativas da equipe, com partes subjetivas, e não vêm de uma API.

## 5. APIs externas e tecnologias

**Tecnologias:** Vite, React, TypeScript (com TSX), React Router, React-Bootstrap e Bootstrap, Vitest e Testing Library, ESLint e Prettier.

A biblioteca de estilos é o **React-Bootstrap**, por já ser conhecida pela equipe. Como o React controla o DOM, usar o JavaScript do Bootstrap diretamente poderia gerar conflitos, e por isso foi escolhida a versão adaptada para React, em que os componentes recebem propriedades em vez de classes em HTML.

**API externa:**

- **FIPE (fipe.api.br):** consulta o preço de referência e o histórico de preços de cada modelo, pelo código FIPE e pelo ano. É a única API consumida pela aplicação.

O Wikidata e a NHTSA vPIC foram avaliados no início do projeto como fontes complementares e não foram integrados. Outras opções gratuitas (CarAPI e CarSpecsAPI) foram testadas e também descartadas por trazerem dados limitados. As fichas técnicas, a história e as notas dos modelos ficam no catálogo local, mantido pela equipe.

## 6. Justificativa técnica e relação com os requisitos da disciplina

O tema permite uma aplicação coesa, em que cada requisito técnico tem uma função clara dentro do produto.

- **React, TypeScript e Vite:** o projeto usa tipagem estrita, e os dados são representados por interfaces e tipos próprios. Entradas externas (resposta da FIPE e dados do `localStorage`) são tratadas como `unknown` e validadas antes do uso.
- **Componentização:** as telas são formadas por componentes reutilizáveis com responsabilidades bem definidas, como `CardModelo`, `CardComparacao` e `ModalListas`.
- **Bibliotecas de estilo:** React-Bootstrap para layout, componentes e responsividade.
- **Gerenciamento de estado:** estado local com `useState` (seleção no comparativo, termo e marca da busca, modais) e estado compartilhado com contexto (`ListasProvider`), usado pela página do modelo, pelas listas e pelo menu de perfil.
- **Hooks personalizados:** encapsulam o armazenamento local, a consulta à FIPE, o acesso ao contexto das listas e a rolagem horizontal.
- **Roteamento e navegação:** rotas separam catálogo, modelo, comparativo e listas, com parâmetros de rota para modelo e lista.
- **Consumo de API externa:** serviço dedicado com validação das respostas, cache, tratamento de erro e estados de carregamento.
- **Testes unitários:** Vitest com Testing Library, executados por `npm run test`.
- **Funcionalidades mínimas da modalidade:** listagem (catálogo e listas), criação (nova lista), edição (renomear lista, adicionar e remover modelos), remoção (excluir lista), detalhes (página do modelo), busca e ordenação (busca por marca e modelo, listas ordenadas pela nota), tratamento visual de carregamento, sucesso e erro (consulta à FIPE) e persistência no `localStorage`.
- **Separação de responsabilidades:** cálculo de notas, ordenação, regras das listas, filtro da busca e conversão dos dados da FIPE ficam em `src/utils`, fora dos componentes, o que facilita a manutenção e os testes.
- **Responsividade e documentação:** interface responsiva e documentação do cálculo das notas em `car-e-data/docs`.
