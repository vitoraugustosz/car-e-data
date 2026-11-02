# Proposta de Projeto: Car&Data

**Integrantes:** Vitor Augusto da Silva e Raul Teodoro

**Título provisório:** Car&data - Plataforma de comparação e avaliação de carros usados

**Modalidade:** Aplicação web tradicional.

## 1. Descrição da aplicação

O Car&Data será uma aplicação web voltada a auxiliar pessoas na pesquisa e comparação de automóveis usados, com foco em modelos populares e comuns no mercado brasileiro. O catálogo será delimitado a aproximadamente 10 a 15 modelos selecionados pela equipe, priorizando veículos que façam parte da realidade de compra de um cidadão médio, evitando modelos de nicho ou de baixa representatividade no mercado nacional.

A aplicação permitirá consultar informações técnicas dos veículos, comparar diferentes modelos e versões e avaliar sua adequação às necessidades e prioridades do comprador. Apresentar o que cada veículo tem de concreto, para que, com base no perfil do usuário, a escolha possa ser feita. A comparação poderá considerar critérios como preço de referência, consumo de combustível, características do motor, manutenção e outros atributos relevantes para a escolha de um automóvel.

Entre as funcionalidades previstas estão:

- **Catálogo de veículos:** listagem dos modelos selecionados, com informações de identificação e especificações técnicas disponíveis.
- **Busca, filtros e ordenação:** pesquisa por nome, marca, ano e características, além de filtros por faixa de preço e ordenação conforme atributos selecionados.
- **Comparador de veículos:** visualização lado a lado das características de dois ou mais veículos.
- **Avaliação por critérios:** cálculo de uma pontuação comparativa a partir de critérios e pesos definidos pelo usuário, permitindo adaptar a comparação às suas prioridades.
- **Perfil do usuário:**: conjunto de dados coletados com base em um formulário respondido pelo usuário, com informações e número utilizados na recomendação de veículos e na avaliação de cada modelo e versão
- **Detalhes do veículo:** apresentação das especificações disponíveis, preços de referência e respectivas fontes de informação.
- **Favoritos e preferências:** possibilidade de salvar veículos de interesse, criar listas de preferências e preferências de comparação, mantendo esses dados disponíveis após recarregar a aplicação.

O catálogo inicial será mantido pela equipe a partir de fontes documentadas, com os dados organizados em uma estrutura tipada. Informações indisponíveis não serão inventadas, e a aplicação deverá indicar quando determinado atributo não possuir dados suficientes para ser apresentado ou considerado na pontuação.

## 2. Organização e estrutura do projeto

O projeto seguirá a seguinte organização entre suas pastas de desenvolvimento:
```
car-e-data
├───public
└───src
    ├─── assets/        arquivos estáticos como imagens e fontes
    ├───componentes     componentes reutilizáveis
    ├───contexts        estado compartilhado
    ├───data            catálogo local
    ├───hooks           hooks personalizados
    ├───paginas         uma por rota (Home, Perfil, Modelo, Comparativo, Listas)
    │   ├───Comparativo
    │   ├───Home
    │   ├───Lista
    │   ├───Modelo
    │   └───Perfil
    ├───services        chamadas à API e cache
    ├───types           interfaces e tipos
    └───utils           filtro, ordenação, pontuação


```

A aplicação terá um total de 5 páginas, sendo elas:
- Home: Página inicial com carroséis de cards de modelos de carros, separados por fabricantes
- Perfil: Página que apresenta as preferências e informações do perfil do usuário. Além de mostrar a lista de favoritos e as listas criadas pelo mesmo
- Modelo: Página padrão adaptativa para cada modelo de carro, com fotos, história e as informações mais detalhadas de cada modelo. Podendo ser acessado pelos cards dos modelos
- Comparativo: Página que apresentará dois cards de modelos de carro escolhidos, comparando seus atributos atribuindo uma nota a cada
- Listas: As listas serão basicamente uma tela com um conjunto de modelos escolhidos pelo usuário, podendo conter anotações personalizadas

```mermaid

graph TD
    Home --> Modelo;
    Home --> Comparativo;
    Comparativo --> Modelo; 
    Home --> Perfil;
    Perfil --> Listas;
    Listas --> Modelo;
```

**
![Imagem exemplo da tela home com usuário logado](car-e-data/public/prototipo-tela-home-perfil-logado.jpeg)

![Imagem exemplo da tela comparativo entre modelos](car-e-data/public/prototipo-tela-comparativo.jpeg)

## 3. APIs externas e tecnologias

A aplicação utilizará a ferramenta de desenvolvimento e *building* vite, usado para configurar a aplicação para o uso da biblioteca ReactJS para o desenvolvimento front-end, com código escrito em typescript e Typescript XML (TSX) 

A biblioteca de estilos escolhida será a **React-bootstrap**, por já ser de conhecimento dos alunos e por isso ter uma curva de aprendizado menor para o desenvolvimento do nosso projeto. Porém nesse caso, adaptar os componentes para componentes React. Ao invés de montar o HTML com classes, serão componentes com propriedades já criados. Como o React já altera o DOM do documento, usar o bootstrap para JS poderia gerar problemas no desenvolvimento, por isso uma biblioteca adaptada para React.

A aplicação utilizará fontes externas para consultar preços de referência e complementar as informações técnicas do catálogo:

- **FIPE API (Parallelum)** (*API principal*): consulta de marcas, modelos, anos e preços médios de referência da Tabela FIPE, associando os resultados aos veículos cadastrados no catálogo.
- **Wikidata** (*API de apoio, opicional*): fonte complementar de informações estruturadas sobre fabricantes, modelos e características técnicas, quando disponíveis, como história para apresentação do modelo.
- **NHTSA vPIC API** (*API opicional*): fonte complementar para consultar informações e características de veículos, conforme a disponibilidade de dados para os modelos e anos selecionados.


A equipe verificará a cobertura, a correspondência entre versões e a viabilidade de integração de cada fonte durante a etapa inicial do desenvolvimento. Os dados obtidos externamente serão normalizados para uma estrutura interna comum, evitando que as telas da aplicação dependam diretamente dos formatos específicos de cada API.

As informações do catálogo serão mantidas localmente no projeto, caso as API opicionais não tragam as informações necessárias, enquanto os preços de referência serão consultados externamente. Caso contrário, dados dos carros poderão ser consultados diretamente da Wikidata ou NHTSA vPIC. Resultados de consultas poderão ser armazenados em cache no navegador, com tratamento de falhas e indicação da data da última atualização disponível.

## 4. Justificativa técnica e relação com os requisitos da disciplina

O tema permite desenvolver uma aplicação coesa que abrangeos requisitos técnicos propostos para a disciplina

A aplicação será desenvolvida com React, TypeScript e Vite, utilizando tipagem estrita e componentes reutilizáveis para organizar as diferentes áreas do sistema. A navegação será estruturada por rotas, separando o catálogo, os detalhes dos veículos, o comparador e as preferências do usuário.

O gerenciamento de estado será utilizado para controlar os filtros, os veículos selecionados para comparação e as preferências de avaliação. Hooks personalizados serão empregados para encapsular operações como carregamento do catálogo, consulta de preços e gerenciamento dos dados da aplicação.

A integração com APIs externas exigirá a implementação de serviços responsáveis pelas requisições, validação e normalização das respostas, tratamento de erros e estados de carregamento. A persistência local permitirá manter favoritos, preferências e dados selecionados pelo usuário entre sessões.

As funções de filtragem, ordenação e cálculo da pontuação comparativa serão separadas da interface, facilitando sua manutenção e a criação de testes unitários. Também serão realizados testes de integridade do catálogo, validação dos dados e verificação das regras de comparação. Além do preenchimento de formulários das informações relevantes do perfil de usuário de compra, como salário mensal, reserva financeira, trajeto casa-trabalho, etc.

O usuário terá seus dados salvos de perfil de usuário, além de veículos favoritados, com notas (anotações) em cada um, e listas de veículos favoritados. Essas entidades, perfil de usuário e favoritados (junto de suas listas), poderão claramente ser visualizadas, além de editadas, adicionando ou removendo veículos da lista, anotações pessoais em cada modelo ou mudando informações do perfil. Feedback de sucesso poderá ser feito com mensagens claras, como na alteração do perfil e criação de lista pessoal de veículos. 

Por fim, a aplicação será desenvolvida com atenção à responsividade, à organização modular do código, à documentação e à separação de responsabilidades. O projeto será evoluído incrementalmente, permitindo validar as funcionalidades e revisar as decisões de implementação ao longo das entregas da disciplina.

## 5. Como instalar e executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) em versão LTS recente (20.19 ou superior, ou 22.12 ou superior)
- npm (já vem com o Node.js)
- Git

### Instalação

```bash
git clone https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-7.git
cd fe2-2026-2-projeto-equipe-7/car-e-data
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

