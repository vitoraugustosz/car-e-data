# Car&Data

**Integrantes:** Vitor Augusto da Silva e Raul Teodoro

**Título provisório:** Car&data - Plataforma de comparação e avaliação de carros usados

**Modalidade:** Aplicação web tradicional

## 1. Descrição da aplicação

O Car&Data será uma aplicação web voltada a auxiliar pessoas na pesquisa e comparação de automóveis usados, com foco em modelos populares e comuns no mercado brasileiro. Com um catálogo de veículos com informações que podem ser consultadas, ou comparadas com outros modelos. /*O catálogo será delimitado a aproximadamente 10 a 15 modelos selecionados pela equipe, priorizando veículos que façam parte da realidade de compra de um cidadão médio, evitando modelos de nicho ou de baixa representatividade no mercado nacional.*/

A aplicação permitirá consultar informações técnicas dos veículos, comparar diferentes modelos e versões e avaliar sua adequação às necessidades e prioridades do comprador. Apresentar o que cada veículo tem de concreto, para que, com base no perfil do usuário, a escolha possa ser feita.

### Funcionalidades principais planejadas

1. **Catálogo de veículos:** listagem dos cards dos modelos separados por fabricante em um carrossel com uma padronização das imagens;
1. **Detalhes do veículo:** Página de apresentação das especificações disponíveis, preços de referência e respectivas fontes de informação. Acessível após acessar o card do modelo;
1. **Busca, filtros e ordenação:** Pesquisa por nome e marca, além de filtros por faixa de preço e ordenação conforme atributos selecionados;
1. **Comparador de veículos:** página de visualização lado a lado das características de dois veículos;
1. **Índices e pontuações:** todo veículo terá uma nota geral a partir das notas de cada índice (índices de custo, manutenção, adequação, adaptabilidade e desempenho). Essas notas dos índices serão gerados com base em modelos pré-definidos na aplicação. Essa pontuação será visível na página de cada modelo;
1. **Avaliação por critérios:** As avaliações poderão ser geradas na página de comparação, em uma comparação das notas em cada atirbuto entre dois modelos.
1. **Favoritos e preferências:** será possível ssalvar veículos de interesse nos favoritos e em listas criadas pelo usuário, como em sites de compras como Amazon. O usuário poderá criar estas listas de preferências e salvar os veículos em suas listas, e definir em cada lista sua preferências de comparação (escolher o índice para comparação, como desempenho) e a lista ordena os modelos. Além de poder atualizar adicionando ou removendo veículos da lista, ou apagar listas existentes. Esses dados deverão ser disponíveis após recarregar a aplicação e poderão ser acessados no perfil do user;

> ***🛈 NOTE***: A comparação apresentará informações básicas dos modelos de início (ano, motorização, potência, torque, tipo de carroceria, espaço do porta-malas e preço), e uma nota geral, de 0 a 10, que será gerada com base em outras notas de índices, como consumo, adaptabilidade, desempenho e outros. Esses índices terão também notas de 0-10 com base nas informações mais específicas, como consumo, mecânica geral, custos, emissões etc. As variáveis utilizadas para esses índices não estão apresentadas até o momento por não sabermos ainda das limitações das APIs, e como esses dados serão trabalhados e inseridos na aplicação, e com isso, se o escopo se manterá extenso, ou limitado no quesito destas variáveis. 

O catálogo inicial será mantido pela equipe a partir de fontes documentadas, com os dados organizados em uma estrutura tipada. Informações indisponíveis não serão inventadas, e a aplicação deverá indicar quando determinado atributo não possuir dados suficientes para ser apresentado ou considerado na pontuação.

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

### Executar em desenvolvimento

```bash
npm run dev
```

O terminal mostra o endereço local (normalmente `http://localhost:5173`). Abra-o no navegador.

### Executar os testes (em desenvlvimento e não completado)

```bash
npm run test
```

### Verificar a qualidade do código (lint)

```bash
npm run lint
```

### Formatar o código

```bash
npm run format
```

## 3. Organização e estrutura do projeto

O projeto seguirá a seguinte organização entre suas pastas de desenvolvimento:
```
car-e-data
├───public/
│   ├───marcas/        logos das marcas das fabricantes
│   ├───modelos/       imagens padronizadas dos modelos no card
│   └───hero/          imagens de apresentações dos heros das páginas de modelos e home
│
├───src
│   ├───assets/        arquivos estáticos como imagens e fontes
│   ├───componentes/    componentes reutilizáveis
│   │   ├───BarradeNavegação/    Navbar de navegação entre páginas e acesso ao perfil
│   │   ├───CardModelo/          Card do modelo clicável que nos levará a página do modelo        
│   │   ├───CarrosselMarca/      Carrossel de cards de modelos de uma determinada fabricante               
│   │   ├───HeroImage/           Hero com uma imagem principal, na home e página de modelos
│   │   ├───Menu/                OffCanva após apertar o botão do menu hamburguer da NavBar
│   │   └───SeletorModelo/       Componente de formulário utilizado na página Comparativo para selecionar o modelo
│   │
│   ├───contexts/       estado compartilhado
│   ├───data/           catálogo local
│   ├───hooks/          hooks personalizados
│   ├───paginas/        uma por rota (Home, Perfil, Modelo, Comparativo, Listas)
│   │   ├───Comparativo/
│   │   ├───Home/
│   │   ├───Lista/
│   │   ├───Modelo/
│   │   └───Perfil/
│   │
│   ├───services/       chamadas à API e cache
│   ├───types/          interfaces e tipos
│   ├───utils/          filtro, ordenação, pontuação
│   ├───App.tsx         definição das rotas
│   └───main.tsx        ponto de entrada
│   
├─── index.html 
├─── tsconfig.json   
├─── package.json
└─── vite.config.ts


```
### Páginas
A aplicação terá um total de 5 páginas, sendo elas:
- Home: Página inicial com carroséis de cards de modelos de carros, separados por fabricantes
- Perfil: Aparecerá não como uma página por completo, mas um OffCanva ao acessar o perfil, com as opção de ver as listas de favoritos
- Modelo: Página padrão adaptativa para cada modelo de carro, com fotos, história e as informações mais detalhadas de cada modelo. Podendo ser acessado pelos cards dos modelos
- Comparativo: Página que apresentará dois cards de modelos de carro escolhidos, comparando seus atributos atribuindo uma nota a cada
- Listas: As listas serão basicamente uma tela com um conjunto de modelos escolhidos pelo usuário, ordenados

#### Percurso do usuário entre as páginas

```mermaid

graph TD
    Home --> Modelo;
    Home --> Comparativo;
    Comparativo --> Modelo; 
    Home --> Perfil;
    Perfil --> Listas;
    Listas --> Modelo;
```
### Protótipos das telas
**
![Imagem exemplo da tela home com usuário logado](car-e-data/public/prototipo-tela-home-perfil-logado.jpeg)

![Imagem exemplo da tela comparativo entre modelos](car-e-data/public/prototipo-tela-comparativo.jpeg)


### Notas dos veículos

- O cálculo está em `src/utils/notas.ts` e os dados de cada modelo em `src/data/notas.ts`. O passo a passo com um exemplo completo está em [`car-e-data/docs/COMO-CALCULAR-NOTAS.md`](car-e-data/docs/COMO-CALCULAR-NOTAS.md).
- Os índices de custo, manutenção e adequação (parte concreta e subjetiva) formam a nota geral. Faltando algum dado, a nota da área aparece como "—".

### API da FIPE (pronta, ainda não usada nas telas)

- Cliente em `src/services/fipe.ts`, com tipos em `src/types/fipe.ts`. Valida a resposta (`unknown` → tipos próprios) e guarda as consultas em cache durante a sessão.
- `src/utils/fipe.ts` converte o histórico de preços em preço e depreciação anual (`ReferenciaMercado`), que entram no cálculo da nota de custo.
- Funciona sem token. Para aumentar o limite de requisições, copie `.env.example` para `.env` e preencha `VITE_FIPE_TOKEN`.

## 4. Funcionalidades implementadas

### Estrutura e configuração

- Projeto criado com Vite, React e TypeScript, com tipagem estrita.
- React-Bootstrap e Bootstrap como biblioteca de estilos. O CSS próprio (`styles.css`) é usado apenas onde o Bootstrap não cobre (imagem de destaque e faixa de rolagem).
- Scripts `dev`, `build`, `lint` e `format` (Prettier) configurados.

### Catálogo local

- Dados tipados com as interfaces `Marca`, `Modelo` e `Versao`, em `src/data/marcas.ts`.
- 5 marcas (Fiat, Chevrolet, Volkswagen, Ford e Renault) e 18 modelos. As versões de cada modelo ainda não possuem dados.

### Página Home

- Imagem de destaque com o título e o subtítulo da aplicação.
- Seção "Marcas" com uma fileira por marca, mostrando o logo e os cards dos modelos (imagem e nome).
- Cada fileira rola horizontalmente (arrastar, deslizar ou trackpad), com encaixe dos cards (*scroll snap*).

### Barra de navegação

- Barra do React-Bootstrap sobreposta ao topo da página, com ícone de menu que abre um menu lateral (*Offcanvas*).
- Links (Catálogo, Comparar e Minhas listas) visíveis diretamente na barra em telas a partir de 576px. Os itens ficam em `src/data/menu.ts`.

### Página Comparativo (estrutura inicial)

- Duas áreas lado a lado (empilhadas em telas pequenas), cada uma com seletores em cascata: Marca, Modelo e Versão.
- Ao trocar a marca, o modelo e a versão são reiniciados. O seletor de versão fica desabilitado enquanto não houver versões cadastradas.
- O componente `SeletorModelos` é reutilizado nas duas áreas.

### Componentização

- Componentes reutilizáveis: `BarradeNavegacao`, `HeroImage`, `CarrosselMarca`, `CardModelo` e `SeletorModelos`.
- Páginas `Home` e `Comparativo`, com props e dados tipados por interfaces.

### Em desenvolvimento

- Roteamento entre as páginas.
- Consumo da API da FIPE.
- Contextos e hooks personalizados.
- Perfil, favoritos e listas (criar, editar e remover) com persistência no `localStorage`.
- Busca, filtros e ordenação.
- Estados de carregamento, sucesso e erro.
- Comparação entre os carros selecionados.
- Testes unitários.

## 5. APIs externas e tecnologias

A aplicação utilizará a ferramenta de desenvolvimento e *building* vite, usado para configurar a aplicação para o uso da biblioteca ReactJS para o desenvolvimento front-end, com código escrito em typescript e Typescript XML (TSX) 

A biblioteca de estilos escolhida será a **React-bootstrap**, por já ser de conhecimento dos alunos e por isso ter uma curva de aprendizado menor para o desenvolvimento do nosso projeto. Porém nesse caso, adaptar os componentes para componentes React. Ao invés de montar o HTML com classes, serão componentes com propriedades já criados. Como o React já altera o DOM do documento, usar o bootstrap para JS poderia gerar problemas no desenvolvimento, por isso uma biblioteca adaptada para React. Casos especificos utilizam um `styles.css` para fins de estilização que vai além das limitações do bootstrap.

A aplicação utilizará fontes externas para consultar preços de referência e complementar as informações técnicas do catálogo:

- **FIPE API (Parallelum)** (*API principal*): consulta de marcas, modelos, anos e preços médios de referência da Tabela FIPE, associando os resultados aos veículos cadastrados no catálogo.
- **Wikidata** (*API de apoio, opicional*): fonte complementar de informações estruturadas sobre fabricantes, modelos e características técnicas, quando disponíveis, como história para apresentação do modelo.
- **NHTSA vPIC API** (*API opicional*): fonte complementar para consultar informações e características de veículos, conforme a disponibilidade de dados para os modelos e anos selecionados.

> ***🛈 NOTE***: A equipe verificará a cobertura, a correspondência entre versões e a viabilidade de integração de cada fonte durante a etapa inicial do desenvolvimento. Os dados obtidos externamente serão normalizados para uma estrutura interna comum, evitando que as telas da aplicação dependam diretamente dos formatos específicos de cada API.  
>  
> As informações do catálogo serão mantidas localmente no projeto caso as API opicionais não tragam as informações necessárias, enquanto os preços de referência serão consultados externamente. Caso contrário, dados dos carros poderão ser consultados diretamente da Wikidata ou NHTSA vPIC. Resultados de consultas poderão ser armazenados em cache no navegador.




## 6. Justificativa técnica e relação com os requisitos da disciplina

O tema permite desenvolver uma aplicação coesa que abrangeos requisitos técnicos propostos para a disciplina

A aplicação será desenvolvida com React, TypeScript e Vite, utilizando tipagem estrita e componentes reutilizáveis para organizar as diferentes áreas do sistema. A navegação será estruturada por rotas, separando o catálogo, os detalhes dos veículos, o comparador e as preferências do usuário.

O gerenciamento de estado será utilizado para controlar os filtros, os veículos selecionados para comparação e as preferências de avaliação. Hooks personalizados serão empregados para encapsular operações como carregamento do catálogo, consulta de preços e gerenciamento dos dados da aplicação.

A integração com APIs externas exigirá a implementação de serviços responsáveis pelas requisições, validação e normalização das respostas, tratamento de erros e estados de carregamento. A persistência local permitirá manter favoritos, preferências e dados selecionados pelo usuário entre sessões.

As funções de filtragem, ordenação e cálculo da pontuação comparativa serão separadas da interface, facilitando sua manutenção e a criação de testes unitários. Também serão realizados testes de integridade do catálogo, validação dos dados e verificação das regras de comparação. Além do preenchimento de formulários das informações relevantes do perfil de usuário de compra, como salário mensal, reserva financeira, trajeto casa-trabalho, etc.

O usuário terá seus dados salvos de perfil de usuário, além de veículos favoritados, com notas (anotações) em cada um, e listas de veículos favoritados. Essas entidades, perfil de usuário e favoritados (junto de suas listas), poderão claramente ser visualizadas, além de editadas, adicionando ou removendo veículos da lista, anotações pessoais em cada modelo ou mudando informações do perfil. Feedback de sucesso poderá ser feito com mensagens claras, como na alteração do perfil e criação de lista pessoal de veículos. 

Por fim, a aplicação será desenvolvida com atenção à responsividade, à organização modular do código, à documentação e à separação de responsabilidades. O projeto será evoluído incrementalmente, permitindo validar as funcionalidades e revisar as decisões de implementação ao longo das entregas da disciplina.



