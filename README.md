# Car&Data

**Integrantes:** Vitor Augusto da Silva e Raul Teodoro

**Título:** Car&Data - Plataforma de comparação e avaliação de carros usados

**Modalidade:** Aplicação web tradicional
 
## 1. Descrição da aplicação

O Car&Data é uma aplicação web que ajuda pessoas a pesquisar e comparar automóveis usados, com foco em modelos populares no mercado brasileiro. O catálogo reúne fichas técnicas, preço de referência da Tabela FIPE e uma nota de 0 a 10 para cada veículo, de modo que a escolha possa ser feita com base no que cada carro tem de concreto.

O catálogo é mantido pela equipe em arquivos tipados (`src/data`), a partir de fontes documentadas. Informações indisponíveis não são inventadas: quando falta dado para um atributo, a aplicação mostra "—" e esse atributo não entra na pontuação.

### Funcionalidades
 
1. **Catálogo de veículos:** a página inicial mostra uma fileira por fabricante, com o logo da marca e os cards dos modelos em um carrossel de rolagem horizontal (arrastar, deslizar ou trackpad).
2. **Detalhes do veículo:** página de cada modelo com imagem de destaque, nota geral, ficha técnica e preço de referência da FIPE com o mês de consulta. A página mostra estados de carregamento, erro e sucesso da consulta.
3. **Busca:** pesquisa de modelos no catálogo.
4. **Comparador de veículos:** o usuário escolhe dois modelos (marca e modelo) e a aplicação mostra um card por carro, lado a lado, com foto, nota geral e barras de nota em seis critérios: preço, custo, manutenção, consumo, desempenho e adequação. Em cada critério, a maior nota aparece em verde e em destaque, e a menor fica em cinza.
5. **Índices e notas:** cada veículo recebe uma nota geral a partir de três índices (custo, manutenção e adequação). A metodologia está em [`car-e-data/docs/COMO-CALCULAR-NOTAS.md`](car-e-data/docs/COMO-CALCULAR-NOTAS.md).
6. **Favoritos e listas:** o usuário cria listas, renomeia, exclui (com confirmação), e adiciona ou remove modelos pela página do modelo. Cada lista mostra seus modelos ordenados pela nota geral. As listas ficam salvas no `localStorage` e continuam disponíveis após recarregar a página. O menu de perfil dá acesso rápido a elas.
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

A consulta à FIPE funciona sem token, mas a API limita as requisições por dia. Para aumentar o limite, copie `.env.example` para `.env` e preencha `VITE_FIPE_TOKEN`. O arquivo `.env` não deve ser enviado ao repositório.
 
### Executar em desenvolvimento

```bash
npm run dev
```

O terminal mostra o endereço local (normalmente `http://localhost:5173`). Abra-o no navegador.
 
### Gerar a versão de produção

```bash
npm run build
```

Os arquivos são gerados na pasta `dist`. Para visualizá-los localmente:
 
```bash
npm run preview
```
 
### Executar os testes
 
Os testes unitários ainda não foram implementados, e o script `test` ainda não existe em `package.json` (veja as pendências na seção 4).
 
### Verificar a qualidade do código (lint)
 
```bash
npm run lint
```
 
### Formatar o código
 
```bash
npm run format
```
 
## 3. Organização e estrutura do projeto
 
```
car-e-data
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
│   │   ├───BotaoPerfil/         menu de perfil (Offcanvas) com acesso às listas
│   │   ├───HeroImage/           imagem de destaque da home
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
│   ├───utils/         notas, catálogo, listas, FIPE e armazenamento
│   ├───App.tsx        definição das rotas
│   └───main.tsx       ponto de entrada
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
| `/modelo/:modeloId` | Modelo | Ficha, nota geral, preço FIPE e botão de favoritar |
| `/comparativo` | Comparativo | Seleção de dois modelos e cards com as notas lado a lado |
| `/listas` | Minhas listas | Todas as listas do usuário e formulário de nova lista |
| `/listas/:listaId` | Lista | Modelos da lista, ordenados pela nota geral |
| `*` | Não encontrada | Aviso de página inexistente |
 
O perfil não é uma página: é um menu lateral (Offcanvas) aberto pelo botão "Perfil", presente na barra da home.
 
#### Percurso do usuário entre as páginas
 
```mermaid
graph TD
    Home --> Modelo
    Home --> Comparativo
    Home --> Perfil
    Perfil --> MinhasListas
    MinhasListas --> Lista
    Lista --> Modelo
    Modelo -->|favoritar| Lista
```
 
### Protótipos das telas
 
![Imagem exemplo da tela home com usuário logado](car-e-data/public/prototipo-tela-home-perfil-logado.jpeg)
 
![Imagem exemplo da tela comparativo entre modelos](car-e-data/public/prototipo-tela-comparativo.jpeg)
 
## 4. Funcionalidades implementadas
 
### Estrutura e configuração
 
- Projeto criado com Vite, React e TypeScript, com tipagem estrita.
- React-Bootstrap e Bootstrap como biblioteca de estilos. O CSS próprio é usado apenas onde o Bootstrap não cobre (imagem de destaque, faixa de rolagem do carrossel e barra de navegação).
- Scripts `dev`, `build`, `lint` e `format` configurados em `package.json`.
- Interface responsiva para celular e computador. No celular, os cards e os logos do carrossel têm tamanho próprio.
### Catálogo local
 
- Dados tipados com as interfaces `Marca`, `Modelo`, `FichaTecnica` e `Versao`, em `src/data/marcas.ts`.
- 7 marcas (Fiat, Chevrolet, Volkswagen, Ford, Renault, Peugeot e Citroën) e 33 modelos.
### Consumo da API da FIPE
 
- Cliente em `src/services/fipe.ts`, com tipos em `src/types/fipe.ts`. As respostas chegam como `unknown` e são validadas e convertidas para tipos próprios. As consultas ficam em cache durante a sessão.
- `src/utils/fipe.ts` converte o histórico de preços em preço atual e depreciação anual (`ReferenciaMercado`), que alimentam a nota de custo.
- Os códigos FIPE dos modelos ficam em `src/data/fipe.ts` (32 dos 33 modelos têm código). O script `scripts/buscar-codigos-fipe.mjs` foi usado para encontrá-los.
- O hook `useMercadoFipe` consulta um modelo (página do modelo) e o hook `useMercadosFipe` consulta vários de uma vez (página da lista). Falhas na consulta não impedem o uso do app: o preço fica indisponível e a página avisa o motivo.
### Notas dos veículos
 
- O cálculo está em `src/utils/notas.ts` e os dados de cada modelo em `src/data/notas.ts`.
- Os índices de custo (50%), manutenção (25%) e adequação (25%) formam a nota geral por média geométrica. Faltando algum dado, a nota da área aparece como "—".
- Só os modelos com dados completos em `src/data/notas.ts` têm nota geral. Os demais mostram "—".
### Páginas Home e Modelo
 
- Home com imagem de destaque, título e uma fileira por marca. Cada fileira rola horizontalmente, com encaixe dos cards (*scroll snap*).
- Página do modelo com imagem de destaque (com imagem reserva da marca), nota geral, ficha técnica e preço da FIPE com o mês de referência, mais indicadores de carregamento, erro e sucesso.
### Página Comparativo
 
- Seleção em cascata de marca e modelo para cada um dos dois carros.
- Quando os dois modelos estão escolhidos, a página consulta a FIPE e mostra um card por carro, lado a lado (empilhados em telas pequenas), com foto, nota geral e seis barras de nota. A maior nota de cada critério é destacada em verde e em tamanho maior, e a menor fica em cinza.
### Favoritos e listas
 
- Contexto (`ListasProvider`) com criar, renomear, remover lista e adicionar ou remover modelo de uma lista.
- Persistência no `localStorage` por meio do hook `useLocalStorage`, que valida os dados salvos antes de usá-los.
- Validação do nome da lista, com mensagens de erro, e confirmação antes de excluir.
- Listas ordenadas pela nota geral, calculada com o preço da FIPE.
### Componentização e hooks
 
- Componentes reutilizáveis listados na seção 3, com props e dados tipados por interfaces.
- Hooks personalizados: `useListas`, `useLocalStorage`, `useMercadoFipe`, `useMercadosFipe` e `useScrollHorizontal`.
- Roteamento com React Router, com layout compartilhado e página de rota não encontrada.
### Pendências
 
- Formulário de dados do perfil do comprador (renda, reserva financeira, trajeto casa-trabalho). O menu de perfil mostra hoje as listas, e a parte "Conta" está reservada.
- Testes unitários e o script `npm run test`.
- Dados de notas dos modelos que ainda não foram preenchidos.
## 5. APIs externas e tecnologias
 
**Tecnologias:** Vite, React, TypeScript (com TSX), React Router, React-Bootstrap e Bootstrap, ESLint e Prettier.
 
A biblioteca de estilos é o **React-Bootstrap**, por já ser conhecida pela equipe. Como o React controla o DOM, usar o JavaScript do Bootstrap diretamente poderia gerar conflitos, e por isso foi escolhida a versão adaptada para React, em que os componentes recebem propriedades em vez de classes em HTML.
 
**API externa:**
 
- **FIPE (fipe.api.br):** consulta o preço de referência e o histórico de preços de cada modelo, pelo código FIPE e pelo ano. É a única API consumida pela aplicação.
O Wikidata e a NHTSA vPIC foram avaliados no início do projeto como fontes complementares e não foram integrados. As fichas técnicas e a história dos modelos ficam no catálogo local, mantido pela equipe.
 
## 6. Justificativa técnica e relação com os requisitos da disciplina
 
O tema permite uma aplicação coesa, em que cada requisito técnico tem uma função clara dentro do produto.
 
- **React, TypeScript e Vite:** o projeto usa tipagem estrita, e os dados são representados por interfaces e tipos próprios. Entradas externas (resposta da FIPE e dados do `localStorage`) são tratadas como `unknown` e validadas antes do uso.
- **Componentização:** as telas são formadas por componentes reutilizáveis com responsabilidades bem definidas, como `CardModelo`, `CardComparacao` e `ModalListas`.
- **Bibliotecas de estilo:** React-Bootstrap para layout, componentes e responsividade.
- **Gerenciamento de estado:** estado local com `useState` (seleção no comparativo, modais) e estado compartilhado com contexto (`ListasProvider`), usado pela página do modelo, pelas listas e pelo menu de perfil.
- **Hooks personalizados:** encapsulam o armazenamento local, as consultas à FIPE e a rolagem horizontal.
- **Roteamento e navegação:** rotas separam catálogo, modelo, comparativo e listas, com parâmetros de rota para modelo e lista.
- **Consumo de API externa:** serviço dedicado com validação das respostas, cache, tratamento de erro e estados de carregamento.
- **Persistência:** as listas do usuário ficam no `localStorage` e permanecem após recarregar a página.
- **Separação de responsabilidades:** cálculo de notas, ordenação, regras das listas e conversão dos dados da FIPE ficam em `src/utils`, fora dos componentes, o que facilita a manutenção e os testes unitários.
- **Responsividade e documentação:** interface responsiva e documentação do cálculo das notas em `car-e-data/docs`.
 
