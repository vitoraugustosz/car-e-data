# Proposta de Projeto: Car&Data

**Integrantes:** Vitor Augusto da Silva e Raul Teodoro

**Título provisório:** Car&data - Plataforma de comparação e avaliação de carros usados

**Modalidade:** Aplicação web tradicional.

## 1. Descrição da aplicação

O Car&Data será uma aplicação web voltada a auxiliar pessoas na pesquisa e comparação de automóveis usados, com foco em modelos populares e comuns no mercado brasileiro. O catálogo será delimitado a aproximadamente 20 a 30 modelos selecionados pela equipe, priorizando veículos que façam parte da realidade de compra de um cidadão médio, evitando modelos de nicho ou de baixa representatividade no mercado nacional.

A aplicação permitirá consultar informações técnicas dos veículos, comparar diferentes modelos e versões e avaliar sua adequação às necessidades e prioridades do comprador. Apresentar o que cada veículo tem de concreto, para que, com base no perfil do usuário, a escolha possa ser feita. A comparação poderá considerar critérios como preço de referência, consumo de combustível, características do motor, manutenção e outros atributos relevantes para a escolha de um automóvel.

Entre as funcionalidades previstas estão:

- **Catálogo de veículos:** listagem dos modelos selecionados, com informações de identificação e especificações técnicas disponíveis.
- **Busca, filtros e ordenação:** pesquisa por nome, marca, ano e características, além de filtros por faixa de preço e ordenação conforme atributos selecionados.
- **Comparador de veículos:** visualização lado a lado das características de dois ou mais veículos.
- **Avaliação por critérios:** cálculo de uma pontuação comparativa a partir de critérios e pesos definidos pelo usuário, permitindo adaptar a comparação às suas prioridades.
- **Detalhes do veículo:** apresentação das especificações disponíveis, preços de referência e respectivas fontes de informação.
- **Favoritos e preferências:** possibilidade de salvar veículos de interesse e preferências de comparação, mantendo esses dados disponíveis após recarregar a aplicação.

O catálogo inicial será mantido pela equipe a partir de fontes documentadas, com os dados organizados em uma estrutura tipada. Informações indisponíveis não serão inventadas, e a aplicação deverá indicar quando determinado atributo não possuir dados suficientes para ser apresentado ou considerado na pontuação.

## 2. APIs externas pretendidas

A aplicação utilizará fontes externas para consultar preços de referência e complementar as informações técnicas do catálogo:

- **FIPE API (Parallelum):** consulta de marcas, modelos, anos e preços médios de referência da Tabela FIPE, associando os resultados aos veículos cadastrados no catálogo.
- **NHTSA vPIC API:** fonte complementar para consultar informações e características de veículos, conforme a disponibilidade de dados para os modelos e anos selecionados.
- **Wikidata:** fonte complementar de informações estruturadas sobre fabricantes, modelos e características técnicas, quando disponíveis, como história para apresentação do modelo.

A equipe verificará a cobertura, a correspondência entre versões e a viabilidade de integração de cada fonte durante a etapa inicial do desenvolvimento. Os dados obtidos externamente serão normalizados para uma estrutura interna comum, evitando que as telas da aplicação dependam diretamente dos formatos específicos de cada API.

As informações do catálogo serão mantidas localmente no projeto, enquanto os preços de referência serão consultados externamente. Resultados de consultas poderão ser armazenados em cache no navegador, com tratamento de falhas e indicação da data da última atualização disponível.

## 3. Justificativa técnica e relação com os requisitos da disciplina

O tema permite desenvolver uma aplicação coesa que abrangeos requisitos técnicos propostos para a disciplina

A aplicação será desenvolvida com React, TypeScript e Vite, utilizando tipagem estrita e componentes reutilizáveis para organizar as diferentes áreas do sistema. A navegação será estruturada por rotas, separando o catálogo, os detalhes dos veículos, o comparador e as preferências do usuário.

O gerenciamento de estado será utilizado para controlar os filtros, os veículos selecionados para comparação e as preferências de avaliação. Hooks personalizados serão empregados para encapsular operações como carregamento do catálogo, consulta de preços e gerenciamento dos dados da aplicação.

A integração com APIs externas exigirá a implementação de serviços responsáveis pelas requisições, validação e normalização das respostas, tratamento de erros e estados de carregamento. A persistência local permitirá manter favoritos, preferências e dados selecionados pelo usuário entre sessões.

As funções de filtragem, ordenação e cálculo da pontuação comparativa serão separadas da interface, facilitando sua manutenção e a criação de testes unitários. Também serão realizados testes de integridade do catálogo, validação dos dados e verificação das regras de comparação. Além do preenchimento de formulários das informações relevantes do perfil de usuário de compra, como salário mensal, reserva financeira, trajeto casa-trabalho, etc.

Por fim, a aplicação será desenvolvida com atenção à responsividade, à organização modular do código, à documentação e à separação de responsabilidades. O projeto será evoluído incrementalmente, permitindo validar as funcionalidades e revisar as decisões de implementação ao longo das entregas da disciplina.
