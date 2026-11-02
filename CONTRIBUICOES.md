# Contribuições

Esse documento organiza todas as contribuições realizadas por cada integrante do projeto, em ordem cronológica. Cada contribuição nesse documento deve informar o código hash do commit, mensagem do mesmo e uma explicação básica do que foi realizado. Além do gráfico atualizado do mapa de commits em cada branch.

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
commit id: "5aa9c0f" tag: "Entrega 1"
commit id: "775585c" tag: "Avaliação"

```


---

## Commits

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