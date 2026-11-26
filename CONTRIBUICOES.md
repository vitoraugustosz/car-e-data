# Contribuições

Esse documento organiza todas as contribuições realizadas por cada integrante do projeto, em ordem cronológica. Cada contribuição nesse documento deve informar o código hash do commit, mensagem do mesmo e uma explicação básica do que foi realizado. Além do gráfico atualizado do mapa de commits em cada branch.

Alterações no projeto apenas de atualização deste documento e commits do envio da avaliação pelo professor não serão contabilizados nesse documento

Esse projeto deve utilizar a convenção de mensagens de commit *Conventional Commits*, na intenção de deixar as mudanças claras, sem a necessidade de abrir este documento para compreender cada alteração, a todo momento. Sendo necessário sua leitura apenas para maiores especificações e linhas de código alteradas

## Convenção Conventional Commits

A mensagem de commit deverá seguir o formato
```bash
commit -m "<tipo>(escopo): <descrição>"
```

Com **tipo** sendo obrigatório e informando a intenção da alteração. **Escopo** é opcional e informa o que a alteração feita pretende alterar, que funcionalidade ou área do código afetada. Já a **descrição** informa um resumo curto da alteração.
Os principais tipos utilizados são:
- `feat`: Uma nova funcionalidade para o usuário.
- `fix`: Uma correção de bug ou correção de acordo com as demandas do professor
- `docs`: Mudanças apenas na documentação.
- `style`: Alterações que não afetam o significado do código (espaços em branco, ponto e vírgula, etc.).
- `refactor`: Uma alteração no código que não corrige um bug nem adiciona uma nova funcionalidade.
- `perf`: Uma alteração que melhora o desempenho.
- `test`: Adição ou correção de testes.
- `chore`: Atualizações de tarefas de build, pacotes ou ferramentas de manutenção.

## Commits

```mermaid
gitGraph
  commit id: "1dc0a9e"
  commit id: "01b87f6"
  commit id: "c4cc492"
  commit id: "6974f79"
  commit id: "e9c8e1d" tag: "Avaliação"
  commit id: "efcba64"
  commit id: "e6e8b20"
  commit id: "5088051"
  commit id: "8a855b6"
  branch paralelo
  checkout paralelo
  commit id: "9e5f558"
  checkout main
  commit id: "4e32ecf"
  merge paralelo id: "c34b48b"
  commit id: "945d889"
  commit id: "8ae0375"
  commit id: "05d4c02"
  commit id: "e46d1fd"
  commit id: "d6c06d9"
  commit id: "5aa9c0f" type: HIGHLIGHT tag: "Entrega 1"
  commit id: "775585c" tag: "Avaliação"
  commit id: "0ffcdfd"
  commit id: "3cf8523" type: HIGHLIGHT tag: "Rec Entrega 1"
  commit id: "3bb6aee"
  commit id: "8a893f4"
  commit id: "aef25d1"
  commit id: "a6ca7da"
  commit id: "b14f493" type: HIGHLIGHT tag: "Entrega 2"
  commit id: "89663bb" tag: "Avaliação"
  commit id: "e621659" tag: "Avaliação"
  commit id: "8cb1d26"
  commit id: "4ae64ec"
  commit id: "cb9924c"
  commit id: "d1a410b"
  commit id: "590cdb7"
  commit id: "d7088b5"
  commit id: "65580e9" tag: "feat/Routes"
  commit id: "d806f03"
  commit id: "1ccc32e" tag: "fix/Pages"
  commit id: "0f4b891"
  commit id: "e85dc76"
  commit id: "3e10b12"
  commit id: "7452a76" tag: "feat/ModeloInfo"
  commit id: "3925c9c"
  commit id: "e839b88"
  commit id: "1d5dfdc"
  commit id: "9d89bd9"
  commit id: "1bd9797"
  commit id: "a09f8b7"
  commit id: "9bfdaf5"
  commit id: "e1d4839" tag: "feat/Listas"
  commit id: "b56d7ea" type: HIGHLIGHT tag: "Entrega 3 - Rec Entrega 2"
  commit id: "c20ccf7"
  commit id: "88ad04a"
  branch refactor/dados order: 1
  checkout refactor/dados
  commit id: "72ad91a"
  commit id: "1c8aca8"
  commit id: "441c270"
  commit id: "35cfa62"
  commit id: "2aa8821"
  checkout main
  commit id: "65c7251" tag: "Avaliação"
  merge refactor/dados id: "8d5c57c"
  commit id: "af26e3b"
  commit id: "6235530" tag: "fix/ListaProvider"
  commit id: "a27444a"
  commit id: "63b36b5"
  checkout refactor/dados
  commit id: "6f5ca9d"
  checkout main
  commit id: "9d04a81"
  commit id: "890f6e1"
  commit id: "5ebccbb"
  commit id: "c4e046e"
  commit id: "0b71107"
  commit id: "f48e789" type: HIGHLIGHT tag: "Rec Entrega 3"
  branch github-main
  checkout github-main
  commit id: "a786e84"
  commit id: "a3523d6"
  commit id: "4eb157f"
  checkout main
  commit id: "ee08a52"
  merge github-main id: "dabc44c" type: HIGHLIGHT tag: "Entrega 4"
  branch feat/fipe
  checkout feat/fipe
  commit id: "42eac67"
  commit id: "44a99ea"
  commit id: "22f9836"
  commit id: "b12a472"
  checkout main
  commit id: "a2b8dcd" tag: "Avaliação"
  checkout feat/fipe
  branch feat/notas
  branch feat/notas-remoto
  checkout feat/notas-remoto
  commit id: "4ea46d7"
  commit id: "5066f9e"
  checkout feat/notas
  commit id: "8c3cc52"
  commit id: "e1fb927"
  checkout main
  merge feat/notas id: "7d53acf"
  checkout feat/notas
  merge feat/notas-remoto id: "18d35f1"
  checkout main
  merge feat/notas id: "20f79c6"
  commit id: "f1a6794"
  branch integracao/busca
  checkout integracao/busca
  commit id: "ad0033a"
  checkout main
  merge integracao/busca id: "71dc5f0"
  commit id: "fe6efe1"
  commit id: "669741b"
  commit id: "825daf8"
  commit id: "0f6010a"
  checkout refactor/dados
  commit id: "03076ec"
  checkout main
  commit id: "1150345"
  commit id: "0697902"
  commit id: "ad83244"
  commit id: "39d5013"
  commit id: "0ab7b76"
  commit id: "adf36e6"
  commit id: "0600ac5"
  commit id: "83496f7"
  commit id: "dc0c718" type: HIGHLIGHT tag: "Rec Entrega 4"
  commit id: "d92d261" 
```


---
## Commits

### `d92d261` — refactor(logo): nova logo mais bonita
**Autor:** Vitor · **Data:** 26/11/2026
Correção da logo provisória. Logo antiga mesmo com uma ideia criativa, tinha uma aplicação e uso errado, principalmente em escala, contraste com a tela, e a aplicação na tela. A logo criava peso na tela de um projeto com ideia principal sendo o minimalismo. A logo competia espaço e atenção dos olhos com a foto do modelo. Com isso, foi feita uma logo mais direta, simples e menor, mais limpa aos olhos, fixa no canto, qeu expressa a ideia inicial, mantendo uma unicidade da simbologia já existente na página principal, mais limpa, com linhas mais finas dando menor contraste na tela mas sem desaparecer

### `83496f7` — fix(page 404): correção da página de erro
**Autor:** Vitor · **Data:** 25/11/2026
Corrigida página do erro 404 de página não encontrada. Adicionado texto simples padrão e imagem de erro (twingo em dúvida)

### `0600ac5` — refactor(notas): adiciona notas faltantes
**Autor:** Raul · **Data:** 25/11/2026
Adicionada nota dos modelos que faltavam (GOL e MAREA), que ficavam com a nota zerada

### `adf36e6` — refactor(marcas): adiciona historias faltantes de modelos
**Autor:** Raul · **Data:** 25/11/2026
Adicionada história de modelos que faltavam (GOL e MAREA)

### `0ab7b76` — refactor(marcas): troca e adição de fotos de alguns modelos
**Autor:** Raul · **Data:** 25/11/2026
Adicionando e corrigindo imagens mais bonitas e/ou em melhor qualidade para cada modelo

### `03076ec` — refactor(marcas): troca de fotos ruins de alguns modelos
**Autor:** Raul · **Data:** 25/11/2026
Alguns modelos como Ford Ka tinham fotos em qualidade baixa e com bordas que estragavam a estética da página do modelo. Trocada de alguns em sala

### `39d5013` — fix(notas-lista): Nota de lista puxa preço da fipe
**Autor:** Vitor · **Data:** 25/11/2026
Atualizado README pra condizer com a realidade atual do projeto

### `ad83244` — fix(notas-lista): Nota de lista puxa preço da fipe
**Autor:** Vitor · **Data:** 25/11/2026
Na lista, ``cardModeloLista`` e ``ordenarModelosPorNota`` chamam notasDoModelo(modelo) sem o argumento, o mercadoDaApi. O cálculo cai no bloco mercado de src/data/notas.ts. Nos dados, esse bloco está como mercado: { preco: 0, depreciacaoAnual: 0 } na maioria dos modelos. Como indiceCusto exige preço positivo, o custo fica pendente e a nota geral vira "—". Enquanto no ``ModeloInfo`` o useMercadoFipe busca o preço e a depreciação na FIPE e os passa ao cálculo. Por isso lá a nota aparecia. Como não tem como chamar o ``useMercadoFipe`` dentro de um map, para cada veículo, foi criado o ``useMercadosFipe`` para mais de um modelo por vez

### `0697902` — refactor: formatação prettier
**Autor:** Vitor · **Data:** 25/11/2026
Rodado o prettier para formatar e identar nosso código

### `1150345` — fix(fipe Laguna): add codigoFipe e anoFipe renault laguna
**Autor:** Vitor · **Data:** 25/11/2026
Corrigido o erro do script de não pegar o ``codigoFipe`` do Renault Laguna. Manualmente, peguei e adicionei o código da fipe do modelo e o ano no ``src/data/fipe.ts``. A versão utilizada foi a versão de entrada, RT 2.0. Muito popular no Brasil e globalmente, e mais comum no mercado de usados. Este motor 2.0 16V foi utilizado também na versão RXE e RX S, ambas intermediárias. A versão top de linha continha um monstro de motor V6 e foi pouco vendido, principalmente pela Renault não ter sido um foco da elite brasileira. O ano escolhido, 1998, foi pelo pico de vendas do modelo, 1997, 1998 e 1999, antes da queda do dólar de 2000 em diante que congelou a venda de modelos 0km no páis, pricipalmente estes com foco na população de grande poder aquisitivo. 

### `0f6010a` — Delete car-e-data/public/hero/padrao/docs directory
**Autor:** Vitor · **Data:** 25/11/2026
Mudança direto pelo github. Apagado o docs/ na pasta errada

### `4b3d1d0` — Delete car-e-data/src/pages/Perfil directory
**Autor:** Vitor · **Data:** 25/11/2026
mudança direto do github apagando a página perfil que não era utilizada

### `825daf8` — test(componentes): testes de NotaGeral, TabelaFicha, CardModelo e CardComparacao
**Autor:** Vitor · **Data:** 25/11/2026

Adicionados testes unitários de componentes visuais, exigidos pelo professor. Foi configurado o Vitest com ambiente jsdom e a Testing Library (`vite.config.ts` e `src/setupTests.ts`), junto do script `npm run test` e das dependências de desenvolvimento necessárias. Foram escritos treze testes em quatro componentes. No `NotaGeral`, verificam a formatação da nota com uma casa decimal, a descrição para leitores de tela e o traço exibido quando a nota está indisponível. Na `TabelaFicha`, verificam uma linha por item da ficha, o destaque em itálico dos dados indisponíveis e o caso de lista vazia. No `CardModelo`, verificam a imagem, o nome, o link para a página do modelo, as ações extras opcionais e a classe adicional. No `CardComparacao`, verificam os dados do card, o destaque em verde da maior nota, o tom cinza da menor e a barra vazia quando falta a nota.


### `fe6efe1` — refactor(marcas): adiciona informações faltantes dos modelos de carros
Adiciona informações faltantes de descrição de motor, porta-malas, história e outros de modelos que não tinham informações

### `71dc5f0` — feat(busca): adiciona sistema de busca
**Autor:** Raul & Vitor· **Data:** 21/11/2026
Aprovado pull request de merge de ``integração/busca`` na main

### `ad0033a` — feat(busca): adiciona sistema de busca
**Autor:** Raul & Vitor· **Data:** 21/11/2026
#### Raul
Criado o sistema de busca do catálogo, aberto por um ícone de lupa ao lado de "Catálogo" na barra da Home. O ícone abre o mesmo menu lateral (offcanvas) que já existia, e a busca aparece abaixo dos links do menu. Em telas menores que 576px o ícone não aparece na barra, mas o botão hambúrguer abre o mesmo menu com a busca.
Funcionamento: a barra "Buscar por marca" filtra as marcas pelo nome, ignorando maiúsculas e acentos ("citroen" encontra "Citroën"), e abaixo dela ficam os ícones com o logo de cada marca. Ao selecionar uma marca, o menu rola até a lista de modelos dela, logo abaixo dos ícones. O botão **Pesquisar** fica disponível assim que a marca é escolhida: sem modelo selecionado, fecha o menu e leva a página até o carrossel daquela marca na Home; com um modelo selecionado, leva direto para a página dele. Clicar de novo na marca ou no modelo desfaz a seleção.
Arquivos:
- `src/components/BuscaCatalogo/` (`index.tsx` e `styles.css`): painel de busca, com o estado do termo, da marca e do modelo escolhidos, no mesmo estilo dos cards do site.
- `src/components/IconeBusca/index.tsx`: ícone de lupa em SVG, usado na barra e no campo de busca.
- `src/utils/catalogo.ts`: nova função `filtrarMarcasPorNome`, mantendo o filtro separado da interface.
- `src/utils/rolagem.ts`: função `rolarAteElemento`, com rolagem suave (sem animação para quem prefere movimento reduzido).
- `src/components/BarradeNavegacao/index.tsx`: menu passou a ser controlado por estado (abre pelo ícone e fecha ao pesquisar), com o painel de busca no offcanvas. A rolagem ou a troca de página só acontecem depois que o menu termina de fechar. Também foi corrigido o nome do botão do hambúrguer, que usava `aria-label` (sobrescrito pelo componente) e agora usa a propriedade `label`.
- `src/components/CarrosselMarca/index.tsx`: cada seção ganhou um `id` (`marca-fiat`, etc.) para a rolagem até ela.
- `src/data/menu.ts` e `src/types/carro.ts`: campo `comBusca`, que marca o item "Catálogo" para receber o ícone.


#### Vitor
Realizado uma integração adequada entre as informações desatualizadas dos arquivos. Trazendo as informações de ``feat/busca`` para uma branch dedicada de integração. O merge automática alterava muitos arquivos de maneira indesejada, como a ``AVALIACAO.md`` do professor. Ajustado para um merge seguro, e aberto pull request para validação do Raul, que de fato desenvolveu esta parte

### `f1a6794` — Merge branch 'feat/notas'
**Autor:** Vitor & Raul· **Data:** 21/11/2026
Corrige a aparência do carrossel de modelos da página inicial. Após a alteração do commit ``e1fb927`` os cards ficavam perfeitos no celular, mas pequenos no computador. O ajuste define a largura dos cards e a caixa dos logos para telas pequenas, mantendo no computador o tamanho que já existia, e a mudança ficou restrita aos arquivos de estilo e ao componente do carrossel.
> As mudanças foram feitas pelo Raul, apenas o Merge pelo Vitor

### `20f79c6` — Merge branch 'feat/notas'
**Autor:** Vitor & Raul· **Data:** 21/11/2026
merge da feat/notas na main. Como o primeiro merge da branch na main já havia levado a integração da FIPE, o card de comparação e o ajuste do carrossel para celular, este segundo merge trouxe o que faltava, ou seja, os dados de notas de mais modelos e o merge anterior da própria branch feitos pelo Raul. Com ele, a main passou a ter o catálogo com notas de vários modelos, o preço vindo da FIPE e o comparativo.
> As mudanças foram feitas pelo Raul, apenas o Merge pelo Vitor


### `18d35f1` — Merge branch 'feat/notas' of https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-7 into feat/notas
**Autor:** Vitor · **Data:** 21/11/2026
Merge feito na branch feat/notas, que juntou a versão local da branch com a versão que estava no GitHub. Enquanto o desenvolvimento do card de comparação e da responsividade do carrossel acontecia localmente, foram enviados ao repositório remoto os commits que adicionam os dados de notas de uma parte dos modelos e, depois, de vários outros modelos. O merge reuniu as duas linhas de trabalho em uma só, sem conflito de conteúdo, de modo que a branch passou a ter tanto a parte visual da comparação quanto os dados de notas de mais modelos.

### `7d53acf` — Merge branch 'feat/notas'
**Autor:** Vitor · **Data:** 21/11/2026
Trazendo todas as funcionalidades da fipe para a branch main


### `5066f9e` — refactor(notas): adiciona notas de mais diversos modelos
**Autor:** Raul · **Data:** 21/11/2026
[falta texto raul]
Continuação do preenchimento manual dos dados técnicos e avaliações em `car-e-data/src/data/notas.ts`, concluindo o catálogo com os modelos das marcas Ford, Renault e Citroën. Foram inseridas as estimativas de consumo e manutenção, a contagem de anúncios analisados (`anunciosTotal` e `anunciosRuins`) e as notas subjetivas de adequação (`aparencia`, `desejabilidade`, `historia` e `conceito`), mantendo o bloco `mercado` zerado para ser preenchido futuramente pela API da FIPE.


### `4ea46d7` — refactor(dados): adiciona notas de uma parte dos modelos
**Autor:** Raul · **Data:** 21/11/2026
Adicionados em `car-e-data/src/data/notas.ts` os dados de avaliação e especificações para o cálculo das notas dos modelos das marcas Peugeot, Fiat, Chevrolet  e Volkswagen. O preenchimento cobre os blocos `custo`, `manutencao` (incluindo levantamento de anúncios) e `adequacao` (com notas técnicas e subjetivas), deixando `mercado` zerado como placeholder para a integração com a API da FIPE.


### `e1fb927` — fix(carroselMarca): responsividade no celular
**Autor:** Vitor · **Data:** 21/11/2026
Correção rápida. Ao conseguir criar um link pelo vs code da porta utilizada para rodar nosso projeto, pude acessar pelo celular e encontrar dificuldade na leitura da página principal. Antes, a logo ocupava a largura natural do espaço disponível. Agora, ele passa a ter uma largura fixa de 7.5rem (geralmente equivalente a 120px), independentemente do tamanho original da imagem. 
Além de configurara os itens do carrossel para terem uma largura flexível e um alinhamento na rolagem. Impedindo que os cards estiquem ou encolham, garantindo que ocupem 42% da largura da tela (respeitando um tamanho mínimo de 10rem no celular e máximo de 16rem no computador) para deixar sempre uma pontinha do próximo item visível. Além disso, o scroll-snap-align: start faz com que, ao soltar a rolagem, o card mais próximo trave perfeitamente alinhado à esquerda, sem parar cortado pela metade.

### `8c3cc52` — feat(CARDCOMPARACAO): padrão estético de comparação entre modelos
**Autor:** Vitor · **Data:** 21/11/2026
Criado um novo card para comparação entre modelos na manhã do dia 21. Ideia é mostrar a comparação entre os modelos das principais notas e índices para o usuário analisar. com uma difernça estética entre melhor e pior nota. As notas não funcionam ainda, apenas com o preço, já que os modelos ainda não possuem notas próprias, apenas o preço, que vem direto da API FIPE, por isso a comparação fica incompleta.

### `b12a472` — fix(API FIPE): api funcional e mostrando na tela de modelo
**Autor:** Vitor · **Data:** 20/11/2026
API se torna funcional, com a requisição sendo feita a partir de um token e agora, aparecendo na tela ``ModeloInfo`` de cada carro, onde extrai ``ConteudoModelo``, consulta o hook, mostra carregamento, erro e aviso de preço atualizado, e preenche o preço de referência da tabela de ficha com o valor da FIPE; a nota de custo passa a usar o mercado vindo da API além de um alerta do bootstrap padrão, informando se a FIPE foi devidamente consultada ou não teve a resposta adequada.
Como a FIPE trabalha com um código de cada versão de cada modelo em cada ano, adicionei no ``types/carro.ts`` a entrada ``codigoFipe`` e ``anoFipe``, que vem do export de ``data/fipe.ts``.
``buscarModeloPorId`` de `` utils/catalogo.ts`` junta ao modelo os códigos de ``data/fipe.ts``.
Foi feita uma alteração em ``serives/fipe.ts``, onde ``lerVeiculo`` passa a aceitar respostas do histórico sem price/referenceMonth, usando o preço mais recente do priceHistory.
Ajustado variáveis de ambiente no .env e .env.example

### `22f9836` — feat(hook fipe)
**Autor:** Vitor · **Data:** 20/11/2026
Criado o hook personalisado ``hooks/useMercadoFipe.ts``, do qual consulta o histórico de preços pelo código FIPE do modelo e devolve preço e depreciação anual (mercado), junto com os estados de carregamento e erro
``services/fipe.ts:`` cliente da API da FIPE (fipe.api.br v2) com leitura validada das respostas (sem any), erro próprio (ErroFipe), cache de requisições por sessão e suporte opcional a token via VITE_FIPE_TOKEN e VITE_FIPE_BASE_URL

### `44a99ea` — chore: script para pegar código fipe dos modelos
**Autor:** Vitor · **Data:** 20/11/2026
Com ajuda de modelo de linguagem de inteligência articial, foi criado um script para gerar o export ideal para modelo com o código da fipe respectivo da versão considerada.
O export então é colocado em um novo arquivo, ``data/fipe.ts`` para poder consultar e pegar as informações diretamente de cada modelo ao importar esse arquivo

### `42eac67` — feat(fipe): adiciona tipos e utilitários da API
**Autor:** Vitor · **Data:** 16/11/2026
Foram criados dois arquivos que preparam o projeto para receber dados da API da FIPE, sem ainda usá-la nas telas. O objetivo é que, quando a API for ligada, o preço e a depreciação do carro entrem direto no cálculo da nota de custo, sem precisar preencher esses dois valores à mão em data/notas.ts.
src/types/fipe.ts: tipos, descreve o formato dos dados que a API FIPE devolve em typescript.
- ItemFipe: o par code e name usado para marcas, modelos e anos.
- ReferenciaFipe: o mês de referência da tabela.
- PrecoHistoricoFipe: um ponto do histórico, com mês, preço em texto e referência.
- VeiculoFipe: o resultado de uma consulta, com marca, modelo, ano, código FIPE, combustível, preço atual e a lista do histórico.
- TipoVeiculoFipe: carros, motos ou caminhões.
src/utils/fipe.ts: conversões, contém funções puras, sem chamada de rede, que transformam o texto da FIPE em números que a lógica de notas entende.

### `dabc44c` — Merge branch 'main' of https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-7
**Autor:** Vitor · **Data:** 15/11/2026
Fiz as alterações do commit anterior, o `ee08a52`, no vscode, para dar o push, git fez esse merge trazendo as mudanças que fiz no repo remoto, trocando nome das logos.

### `ee08a52` — refactor: nomes imagens quebradas
**Autor:** Vitor · **Data:** 15/11/2026
Corrigido arquivo fiat-punto.webp que era chamado em modelos.ts, mas não ia para arquivo nenhum, então trouxe uma foto do punto. Além do Astra, que no modelos.ts, estava `chevrolet-astra` e o nome do arquivo estava como `chevrolet_astra`

### `a3523d6` & `4eb157f` — refactor: corrigindo nome de arquivo pelo github
**Autor:** Vitor · **Data:** 15/11/2026
Corrigi manualmente pelo github a letra maiúscula das logos da Volkswagen e Renault, que quebravam o site em linux. Enquanto em Windows fazia rodar normalmente. Como no meu computador windows eu trocava o nome, mesmo com git add e git commit, o sistema não via alterações e não mudava a letra maiúscula. Para ter certeza, mudei diretamente pelo github

### `0b71107` — feat(notas): adiciona notas subjetivas na adequação e exemplo completo do Peugeot 307
**Autor:** Vitor · **Data:** 15/11/2026
Commit enviando as atualizações após discussão conjunta, de manter as nossas notas de adequação, como aparência, conceito e história. Mesmo que possam mudar de pessoa para pessoa, decidimos manter, principalmente para não matar nosso índice de adequação. Analisaremos se manteremos *desejabilidade*, ou será removido.
Inserimos o modelo de exemplo com dados mais completos na documentação, o Peugeot 307, com dados "inventados" a partir de aproximações de cálculos da época, para o professor poder visualizar.

### `c4e046e` — chore(env.test): implementação base para alimentar a API na logica
**Autor:** Vitor · **Data:** 15/11/2026
Colocado ``COMO-CALCULAR-NOTAS.md`` no diretório correto do projeto. `car-e-data/docs`
Criado .env.test, para começar o desenvolvimento com a API

### `5ebccbb` — docs(README): atualização README
**Autor:** Raul · **Data:** 15/11/2026
Atualização do README de acordo com nossas mudanças recentes, de funcionalidades e organização das pastas

### `890f6e1` — docs: documentação para compreender calculo das notas
**Autor:** Vitor · **Data:** 15/11/2026
Adicionado documento ``COMO-CALCULAR-NOTAS.md``, para que o professor não precise acessar o google drive, tendo as informações transparentes no próprio projeto.
Documento gerado por IA, com base na minha própria documentação, escrita a mão, apenas como uma síntese dos conceitos aplicados. Não aplicando como plágio, já que resumiu um documento de minha autoria

### `9d04a81` — feat(notas): base lógica existente, mas sem aplicação e uso
**Autor:** Vitor e Raul · **Data:** 15/11/2026
Iniciada a base lógica da criação das notas de cada modelo. Trocamos a ``notaGeral`` por `notaDoModelo`. 
Após pesquisarmos outras ideias de API para compôr a FIPE, com informações de motorização, versão, ano, geração etc, notamos que nenhuma API gratuita continha informações o suficiente. CARAPI é limitada no plano gratuito. CARSPECSAPI testamos a aplicação mas o resultado é limitado no plano gratuito, com retornos semelhantes a API FIPE. Decidimos então seguir com o uso exclusivo da FIPE, por enquanto, e arcar com a responsabilidade do preenchimento dos dados das notas de maneira manual, até o momento, do modelo matemática já existente em um documento que havia escrito meses atrás (disponível em ``src/types/notas.ts`` link para documento docx do google Drive caso houver interesse). 
Havia limitações para notas que seriam alimentadas com informações individuais do usuário, que decidimos retirar do projeto semanas atrás. Então, aplicamos a **base** das notas, para que possamos adaptá-la de acordo com a discussão. Mas sem utilidade e diferença prática no projeto. Apenas para salvar o desenvolvimento

### `63b36b5` — mudanças branch refactor/dados
**Autor:** Vitor · **Data:** 15/11/2026
Importada as mudanças do raul para a branch refactor/ListaProvider e merge na main


### `6f5ca9d` — refactor(marcas): adiciona dados e fotos de modelos
**Autor:** Raul · **Data:** 15/11/2026
Escrita a história e especificações disponíveis dos modelos, após descobrirmos as limitações de API disponíveis para ter essas informações. Implementamos apenas algumas especificações, já que outras podem vir a partir da própria FIPE, com base na versão do modelo. Porém, para que possamos desenvolver a lógica de notas, deixamos as informações pertinentes de alguns modelos escritas a mão

### `a27444a` — refactor: botão perfil aparente abrindo na direita
**Autor:** Vitor · **Data:** 15/11/2026
Retirado o react-bootstrap@next do index.html como recomendado pelo professor, além de alterar o botão de perfil, para a aba do offcanva abrir na DIREITA, não na ESQUERDA, como o outro OFFCANVA, que ainda não foi desenvolvido de maneira definitiva

### `6235530` — fix(favoritar): botao favoritar funciona com ListaProvider
**Autor:** Vitor · **Data:** 15/11/2026
Tirado os comentários de ModeloInfo e BarradeNavgeacao utilizando o botão de favoritar modelo, agora que listaprovider foi implementada. Testando, as listas funcionam perfeitamente, com problema da ausência de aplicação das notas para organização. Neste momento a lista organiza apenas por ordem alfabética, já que todo modelo tem nota: --.

### `af26e3b` — fix(ListaProvider): aplicado o código principal do context
**Autor:** Raul · **Data:** 15/11/2026
Adiciona contexto de listas com persistência no localStorage. Pesquisado como se usa o localStorage com React com hook useLocalStorage, além de aguardar comentário do professor em sala sobre esta entrega e o uso do localStorage. Essa entrega corrige erros da última entrega e adiciona funcionalidade da nova entrega

### `8d5c57c` — Merge branch 'refactor/dados' into fix/ListaProvider
**Autor:** Vitor · **Data:** 15/11/2026
Nova branch para o Raul corrigir erros do ListaProvider. Previamente já trouxe as alterações da branche refactor/dados, além de tirar o código comentado do App.tsx esperando ListaProvider

### `2aa8821` — refactor: novas fotos
**Autor:** Vitor · **Data:** 15/11/2026
Adicionada fotos padrão de hero da Citroen, uma foto melhor padrão da peugeot e renault, e fotos de modelos importantes que faltavam (fusca, gol, c3, c4, clio, corsa e vectra). Como foi diminuído o escopo, tratamos o Gol de segunda geração, o "gol bola" como único gol, tirando o G2, depois do nome.

### `35cfa62` — refactor(fotos modelos): novas fotos dos carros
**Autor:** Vitor · **Data:** 14/11/2026
Fotos do hero do Laguna, Logan, Xsara e Stilo, mudança nas logos da Citroën e Peugeot, com um padrão estético mais de acordo com os textos do site. Correção das fotos do peugeot 206, confundido com o 207 (na europa o 207 é o 206 pós facelift de 2009), correção de fotos muito grandes do Palio e Logan e foto virada do Gol. 

### `441c270` — refactor(marcas): mais fotos e novos modelos
**Autor:** Vitor · **Data:** 10/11/2026
Adicionado novos modelos no projeto, entre eles, Fiat Punto, 500 e Stilo, Renault Laguna, Logan e Scénic, Citroen C3, C4, Xsara, Xsara Picasso e C3 picasso. Além de fotos de hero para o 500, Xsara Picasso e Peugeot 106.  

### `88ad04a` — MUDANÇA PARA O PROFESSOR PODER VER AS PAGINAS
**Autor:** Vitor · **Data:** 09/11/2026
Aplicação não funcionava adequadamente pelo ListaProvider estar sendo aplicado mas sem código feito, quebrando a aplicação. Mudança feita apenas para comentar a importação e usos do ListaProvider

> **Nota sobre os commits de Raul em 08/11/2026 (`3925c9c` a `b56d7ea`):** estes nove commits foram registrados em sequência, com poucos minutos de intervalo entre eles. O intervalo curto reflete o momento em que as alterações foram organizadas e registradas no Git, por funcionalidade, e não o tempo gasto no desenvolvimento, que foi anterior aos commits. Raul havia achado que tinha dado commits mas se esqueceu. 



### `b56d7ea` — merge Listas
**Autor:** Raul · **Data:** 08/11/2026
Merge da branch `Listas` na `main`, trazendo para a branch principal os commits da funcionalidade de listas e favoritos.

### `e1d4839` — feat(listas): implementa páginas Minhas listas e Lista
**Autor:** Raul · **Data:** 08/11/2026
Criadas as páginas `MinhasListas` (visão geral das listas do usuário, com formulário para criar uma nova) e `Lista` (cards dos modelos de uma lista, mostrados em ordem pela nota geral, da maior para a menor, com os modelos sem nota ao final). A página `Lista` também permite remover um modelo da lista.

### `9bfdaf5` — feat(listas): adiciona componentes da página de lista
**Autor:** Raul · **Data:** 08/11/2026
Criados os componentes usados pela página de lista: `ListaDeListas` (lista de listas com a quantidade de modelos de cada uma), `CardModeloLista` (card do modelo com posição, nota e botão de remover), `ModalConfirmarExclusao` (confirmação antes de excluir) e `CabecalhoLista` (nome da lista, renomear e excluir).

### `a09f8b7` — refactor(CardModelo): aceita className e ações extras
**Autor:** Raul · **Data:** 08/11/2026
O `CardModelo` passou a receber as props opcionais `className` e `acoes`, para ser reaproveitado fora do carrossel. A largura do card no carrossel (`w-25`) foi movida para o `CarrosselMarca`, que agora a informa por `className`.

### `1bd9797` — feat(favoritos): adiciona botão e modal para salvar modelo em listas
**Autor:** Raul · **Data:** 08/11/2026
Criados o `BotaoFavoritar` e o `ModalListas`. O modal mostra as listas do usuário com caixas de seleção para adicionar ou remover o modelo, e permite criar uma lista nova já com o modelo dentro. O botão muda para "Salvo" quando o modelo está em alguma lista.

### `9d89bd9` — feat(listas): adiciona formulários de nome de lista
**Autor:** Raul · **Data:** 08/11/2026
Criados o `FormNomeLista`, formulário genérico para informar o nome de uma lista, com mensagem de erro no próprio campo, e o `FormNovaLista`, que o usa para criar listas. O mesmo formulário é reaproveitado para renomear.

### `1d5dfdc` — feat(listas): adiciona contexto de listas com persistência no localStorage
**Autor:** Raul · **Data:** 08/11/2026
Criados o hook `useLocalStorage`, o contexto de listas (`ListasContexto` e `ListasProvider`) e o hook `useListas`. O contexto oferece criar, renomear e remover listas e adicionar ou tirar um modelo de uma lista. As listas ficam salvas no `localStorage` e permanecem após recarregar a página. Na primeira visita existe uma lista "Favoritos".

### `e839b88` — feat(listas): adiciona tipos e regras de listas
**Autor:** Raul · **Data:** 08/11/2026
Criados o tipo `ListaModelos` e as funções puras de `utils/listas.ts`: validação do nome (vazio, repetido ou com mais de 40 caracteres), adicionar ou tirar um modelo de uma lista, contagem e validação dos dados lidos do `localStorage`. Também criado `utils/armazenamento.ts`, com a leitura e a gravação seguras no `localStorage`.

### `3925c9c` — feat: listas. Base inicial
**Autor:** Raul · **Data:** 08/11/2026
Primeiro commit da funcionalidade de listas e favoritos, com a base sobre a qual os commits seguintes foram construídos.

### `7452a76` — fix(ModeloInfo): adicionada imagens da fiat e volkswagen, atualizado dados e app
**Autor:** Vitor · **Data:** 08/11/2026
Adicionadas as imagens de destaque (hero) dos modelos da Fiat e da Volkswagen, atualizados os dados em `data/marcas.ts` e ajustado o `App.tsx` para a rota da página do modelo.

### `3e10b12` — fix(cardModelo): carmodelo clicavel para abrir tela do modelo
**Autor:** Vitor · **Data:** 08/11/2026
O `CardModelo` passou a ser clicável. Ao clicar no card, o usuário é levado para a página do modelo escolhido.

### `e85dc76` — fix(type/carro): alteração para receber imagemHero
**Autor:** Vitor · **Data:** 08/11/2026
Alterado o tipo `Modelo` em `types/carro.ts` para receber a imagem de destaque (`imagemHero`) de cada modelo, além de outros dados usados pela página do modelo.

### `0f4b891` — feat(ModeloInfo): página adaptável para cada modelo de carro
**Autor:** Vitor · **Data:** 08/11/2026
Criada a página do modelo, que se adapta a cada carro: imagem de destaque com o nome do modelo, nota geral, texto com a história e ficha técnica. O `HeroImage` passou a aceitar um título próprio, em vez de mostrar apenas o nome do projeto.

### `d806f03` — chore: merge branch feat/Routes na main
**Autor:** Vitor · **Data:** 09/11/2026
Atualizado CONTRIBUICOES com minhas alterações e trazendo mudanças para a main

### `65580e9` — fix(App): Correção de nav duplo na página home
**Autor:** Vitor · **Data:** 09/11/2026
Percebi que não havia como voltar ao home pelo nav. Então criei uma logo em .svg e adicionei no nav, em um nav próprio que só seria utilizado nas páginas que não seriam a home. Apertando na logo, ele retorna a home

### `d7088b5` — fix(App): Correção de nav duplo na página home
**Autor:** Vitor · **Data:** 09/11/2026
A página da Home já tem uma Barra de Navegação própria dentro do hero, por questões estéticas. Para não mexer nisso, criamos uma função que retorna a própria barra, e importamos Outlet do react-router, para poder aninhar rotas retornando esta função.

### `590cdb7` — feat: criado route base entre páginas no projeto
**Autor:** Vitor · **Data:** 09/11/2026
Com base na última aula do professor, importamos o React Router, e usamos para que fosse possível navegar entre páginas pela barra de navegação, alterando os paths no componente da Barra de Navegação, e usando o routes no App.tsx


### `d1a410b` — doc(CONTRIBUICOES) atualização
**Autor:** Vitor · **Data:** 09/11/2026
Atualização do CONTRIBUICOES dos commits atrasados, além de mudança do nome das pastas src/paginas e src/componentes, para src/pages e src/components respectivamente, para que extensões do vscode possam identificar as páginas e facilitar a visualização da árvore de diretórios

### `cb9924c` — feat(useScrollHorizontal): funcionalidade do scroll horizontal para carroséis
**Autor:** Raul · **Data:** 08/11/2026
Desenvolvi a funcionalidade userSCrollHorizontal, que foi explicitada no texto do commit `8a893f4`, desenvolvemos o home esperando essa funcionalidade sem de fato desenvolvê-la. Está funcional, e aplicada na página home, mantendo os ícones de avanço

### `4ae64ec` — chore: move imagens de src/assets para /public
**Autor:** Raul · **Data:** 08/11/2026
Corrigido o caminho das imagens para condizer com as boas práticas, como dito pelo professor na avaliação:
> *data/marcas.ts e Home usam caminhos como src/assets/..., que não funcionam na versão de produção; importe as imagens ou use a pasta public.*
Problemas como
> *Parte dos modelos aponta apenas para a pasta src/assets/modelos/, sem uma imagem, e ford-ecosport não tem extensão.*
> *index.html carrega react-bootstrap@next por CDN, o que gera erro no console; o pacote já está instalado, então remova o script.*

Já foram corrigidos anteriormente pelo *Vitor* nos commits atrasados

### `8cb1d26` — doc(README): atualização README, escopo e funcionalidades
**Autor:** Raul · **Data:** 08/11/2026
Modificado o README para condizer com a realidade do desenvolvimento. De acordo com o comentado pelo professor em aula, espera-se uma diminuição do escopo, o que foi feito. A comparação com base em um perfil do usuário (distância entre casa e trabalho, idade, solteiro, etc) pelo prazo de entrega e tempo disponível não pdoerá ser aplicada. Além de especificada questões problemáticas no projeto, como explicitar funcionalidades (Avaliação do professor dizia: *O README não informa as funcionalidades implementadas.*) e deixar clara nossas limitações

### `b14f493` — feat(comparativo): criação da pagina nova
**Autor:** Vitor · **Data:** 02/11/2026
foi criado o elemento de formulário SeletorModelos, que será usado para selecionar o modelo na página de comparar modelos. No momento ele aceita diferentes versões de um mesmo modelo. Não sabemos se essa funcionalidade vai de fato entrar na versão final. Foi usado os padrões od react-bootstrap como base para desenvolvimento
Esse componente foi criado para a página que foi também criada. Basicamente uma tela que recebe este componente, que deve retornar o card do modelo selecionado, para compará-los. Por depender de muita lógica, essa parte foi deixada para a próxima entrega que foca em lógica

### `a6ca7da` — refactor: melhor entendimento do bootstrap e substituição dos styles.css
**Autor:** Vitor · **Data:** 02/11/2026
Como dito no commit `8a893f4`, a ideia seria que os arquivos `styles.css` todos fossem substituídos pelo uso adequado do bootstrap. Foi feito isso com a BarradeNavegacao, CardModelos e Home.
Adicionado novos modelos, como a Meriva e Vectra na chevrolet, já que não conseguimos achar fotos de Celtas e Agile e Onix.



### `aef25d1` — fix: caminho absoluto das imagens dos modelos
**Autor:** Vitor · **Data:** 02/11/2026

Encontramos o site [carsized.com](https://www.carsized.com/en/), site usado para comparar o tamanho de carros, do qual possui um grande acervo de modelos de veículos de diferentes anos e carrocerias, com uma padronização de fotos das laterais, dianteira e traseira. Com isso, conseguimos uma boa quantidade de imagens para o projeto. Com limitações de modelos nacionais como Palio (e a maioria absoluta dos modelos FIAT pós 90's), chevrolet pós Opel e gol, por exemplo.
Além disso, foi corrigido no arquivo data/marcas.ts o caminho relativo do acesso a pasta assets. E foi organizado em pastas as imagens dos modelos propriamente ditos, e logos das marcas de fabricantes. Além de refatoração do código de alguns componentes, para facilitar a leitura (ao revisar depois de ter concluído, havia fica confuso, então simplifiquei)


### `8a893f4` — feat: base estética da página home
**Autor:** Vitor · **Data:** 02/11/2026

Foram desenvolvidos os componentes estéticos principais da página Home, como o HeroImage, hero de uma imagem principal (no caso, dois Mareas, sedan padrão e Marea Weekend), além de, por problemas do desenvolvimento da lógica, para que pudéssemos analisar a página e testar a lógica da captura dos dados criar em `src/data/marcas.ts`, criamos páginas de estilos separadas para depois adaptá-la para Bootstrap. Seria mais fácil entender o que de fato queríamos, para aí sim, saber o que procurar na documentação do bootstrap depois.
A NavBar foi adaptada, deixando de ser uma cópia da padrão do bootstrap. Além de criado um Menu Hamburguer com svg, sem necessariamente trazer imagens, que estavam causando muitos problemas pela posição e tamanho.
Além de criarmos a estrutura das páginas apresentáveis em um arquivo separado na pasta de dados, para que não fosse necessário, futuramente, se decidirmos criar uma página dedicada de usuário, ou só um offcanva, mudar essa estrutura em vários lugares
OffCanva foi criado dentro de NavBar, podendo se tornar futuramente um componente próprio
Os cards dos modelos de carros também foram criados, sendo modulares, pegando as informações diretamente dos dados do projeto, sem necessariamente passar dados individualmente no arquivo da página. Mas trabalhando com a array e facilitando a manutenção futura com a chegada da API

> Problema que as imagens ainda não apareciam, e tínhamos poucas imagens no padrão que desejávamos, da lateral dos carros

> Trabalhamos na home esperando uma funcionalidade de *scrollar* os carrosseis, antes mesmo de desenvolvê-la, mas trabalhamos já esperando seus props, para que pudessemos desenvolvê-la já sabendo seus argumetos/props e retornos

### `3cf8523` — chore(package.json): correção para recuperação de acordo com critica do professor
**Autor:** Vitor · **Data:** 01/11/2026

Na nossa avaliação anterior, o professor havia escrito: 

- A estrutura de páginas e componentes está presente e sem arquivos vazios; O car-e-data/README.md, no diretório executável do projeto, permanece com o conteúdo padrão do template do Vite; O projeto não fica de pé ao ser executado; O README e CONTRIBUICOES.md estão presentes; Faltam instruções completas e tipagem estrita.

As alterações feitas seguem as recomendações.
Foi removido o arquivo README.md do diretório car-e-data/ . Adicionado no README.md do repositório raíz as instruções para execução do projeto. Foi adicionado no arquivo `tsconfig.json` em compilerOptions o modo de tipagem estrita. Além de, após reler o documento do projeto, nos adiantamos e adicionamos o script de formatação, usando prettier. **Raul** após fazer pesquisas na internet de scripts de formatação em projetos, e eu lendo algumas documentações, especialmente do npm no npm DOCS, descobrimos o prettier, inclusive na pesquisa, encontramos discussões sobre o uso do mesmo, então adicionamos o formatador, e os arquivos necessários, sendo `.prettierignore` e `.prettierrc`, arquivos para o formatador ignorar as regras de formatação e um arquivo com regras de formatação além do padrão respectivamente.
As regras adicionadas foram: 
```JSON
{
  "singleQuote": true, //  Transforma aspas duplas em aspas simples ('hello').
  "trailingComma": "all", //Adiciona uma vírgula no final do último item de objetos, arrays e também em argumentos de funções
  "printWidth": 100 //Aumenta o limite de quebra de linha para 100 caracteres
}
```
Além disso, mudamos a ordem do `CONTRIBUICOES.md` para que commits mais novos apareçam mais acima


### `0ffcdfd` — docs(CONTRIBUICOES): detalhando a descrição de cada commit realizado
**Autor:** Raul · **Data:** 01/11/2026

Detalhamento da descrição de cada commit realizado, neste documento.

### `5aa9c0f` — docs(CONTRIBUIÇÕES): conclusão do modelo do documento
**Autor:** Vitor Augusto · **Data:** 26/10/2026

Conclusão do modelo deste documento: convenção de commits, gráfico de commits e contribuições até aquele momento. Commit avaliado na Entrega 1.

### `d6c06d9` — docs(README): estrutura do projeto e pastas
**Autor:** Vitor Augusto · **Data:** 26/10/2026

Adicionada ao README a árvore de pastas planejada, com a função de cada uma, e corrigida a numeração das seções. A Home voltou ao esqueleto vazio, sem a barra de navegação e sem o `export default`.

### `e46d1fd` — docs(CONTRIBUICOES): criando documentação dos commits realizados
**Autor:** Vitor Augusto · **Data:** 25/10/2026

Criação deste documento com a estrutura base e o texto inicial. Também foram enviadas à pasta `car-e-data/public` as imagens usadas no README como exemplo das páginas.

### `05d4c02` — docs(README): descrição da estrutura do projeto
**Autor:** Vitor Augusto · **Data:** 25/10/2026

Detalhadas no README a estrutura do projeto e as 5 páginas (Home, Perfil, Modelo, Comparativo e Listas), com o fluxo de navegação entre elas e os protótipos. O texto do README também foi reorganizado.

### `8ae0375` — fetch(menuHamburguer): ajustado tamanho do botão de menu
**Autor:** Vitor Augusto · **Data:** 20/10/2026

Menu hambúrguer integrado à barra de navegação e à Home, com o ícone `hamburger-menu.svg` e o botão ajustado. O CSS do Bootstrap foi importado no `main.tsx`, o componente Home entrou no `App.tsx` e a propriedade `page` da barra foi corrigida. Também foi criado o componente Menu, uma variação do menu lateral.

### `945d889` — adding heroimage
**Autor:** Vitor Augusto · **Data:** 19/10/2026

Criado o arquivo do componente HeroImage, a imagem de destaque da Home. Só a estrutura inicial, ainda incompleto.

### `c34b48b` — merge
**Autor:** Vitor Augusto · **Data:** 19/10/2026

Merge da branch `paralelo` na `main`, pedido pelo git ao fazer pull, porque os dois commits anteriores partiam do mesmo ponto do histórico.

### `4e32ecf` — feat(home): estrutura exemplo
**Autor:** Vitor Augusto · **Data:** 19/10/2026

Mesma estrutura de exemplo da Home do commit `9e5f558` (cabeçalho, conteúdo principal e rodapé), junto da instalação das dependências `bootstrap` e `react-bootstrap` no `package.json`.

### `9e5f558` — feat(home): estrutura exemplo
**Autor:** Vitor Augusto · **Data:** 19/10/2026

Adicionada à Home a estrutura de exemplo, dividida em cabeçalho, conteúdo principal e rodapé. Este commit está na branch `paralelo`.

### `8a855b6` — feat(BarradeNavegacao): Base para o Menu Hamburguer
**Autor:** Vitor Augusto · **Data:** 19/10/2026

Criado o componente do menu hambúrguer (pasta `OffCanva`), um menu lateral do React-Bootstrap que abre ao clicar em um ícone, ainda com texto de exemplo.

### `5088051` — feat(BarradeNavegacao): Base do nav do home
**Autor:** Vitor Augusto · **Data:** 19/10/2026

Criado o componente da barra de navegação da Home com o React-Bootstrap, com os itens Home, Comparativo, Catálogo e Perfil, e uma função que desabilita o link da página atual.

### `e6e8b20` — feat: vite e react do projeto
**Autor:** Vitor Augusto · **Data:** 18/10/2026

Criado o projeto na pasta `car-e-data` com Vite, React e TypeScript, incluindo a configuração inicial (`package.json`, `tsconfig` e ESLint), os arquivos base do template (`main.tsx` e `App.tsx`) e a página Home, ainda vazia, em `src/paginas`.

### `efcba64` — docs: correção exigida pelo professor na proposta
**Autor:** Vitor Augusto **Co-authored-by:** Raul · **Data:** 17/10/2026

Proposta corrigida no README conforme a avaliação do professor. Discussão realizada entre os dois colegas para chegar na melhor conclusão e do que deveria ser feito e como. O catálogo foi reduzido para 10 a 15 modelos, a FIPE virou a API principal (Wikidata e NHTSA ficaram opcionais) e o React-Bootstrap foi escolhido como biblioteca de estilos. Também foram adicionados o perfil do usuário e a descrição das entidades editáveis (perfil, favoritos e listas), com feedback de sucesso nas alterações.

### `01b87f6` — Adicionando proposta do projeto
**Autor:** Vitor Augusto **Co-authored-by:** Raul · **Data:** 14/10/2026

Adicionada ao README a proposta do projeto para avaliação do professor: descrição da aplicação e funcionalidades, APIs externas pretendidas e justificativa técnica do uso de React, TypeScript e Vite. Realização conjunta dos dois alunos, após discussão e análise conjunta antes do envio do commit

### `1dc0a9e` — first commit
**Autor:** Vitor Augusto · **Data:** 12/10/2026

Criação do repositório e do `README.md`, sem texto além do nome do repositório.
