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
- `fix`: Uma correção de bug.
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

### First commit
*id: 1dc0a9e0eab9644c1f9541a1d3f196df5dd826e7*<br>
***Autor: Vitor***<br>
*data: 12/10/2026*<br>

Commit de criação do repositório, e criação do arquivo README.md sem nenhum texto além do nome do repositório

---

### Adicionando proposta do projeto
*id: 01b87f6e6d066fec575cc8e006dee437b0e499e2*<br>
***Autor: Vitor***<br>
*data: 14/10/2026*<br>

Adicionado no README nossa proposta do projeto para avaliação do professor, com a descrição da aplicação e suas funcionalidades, as APIs externas pretendidas e a justificativa técnica do uso de React, TypeScript e Vite.

---

### docs: correção exigida pelo professor na proposta
*id: efcba64d2b15d26e7e1ed01d30f5bef3d85eafbc*<br>
***Autor: Vitor***<br>
*data: 17/10/2026*<br>

Corrigida a proposta no README conforme a avaliação do professor. O catálogo foi reduzido para 10 a 15 modelos, a FIPE foi definida como API principal (Wikidata e NHTSA ficaram opcionais) e o React-Bootstrap foi escolhido como biblioteca de estilos. Também foram adicionados o perfil do usuário e a descrição das entidades editáveis (perfil, favoritos e listas), com feedback de sucesso nas alterações.

---

### feat: vite e react do projeto
*id: e6e8b2099273e67ab70e6ee7565542c4c25cdbdf*<br>
***Autor: Vitor***<br>
*data: 18/10/2026*<br>

Criação do projeto na pasta `car-e-data` com Vite, React e TypeScript, incluindo a configuração inicial (package.json, tsconfig e eslint), os arquivos base do template (main.tsx e App.tsx) e a página Home, ainda vazia, dentro de `src/paginas`.

---

### feat(BarradeNavegacao): Base do nav do home
*id: 508805123fa07d3225a9ebd9f6eb5387400f9d57*<br>
***Autor: Vitor***<br>
*data: 19/10/2026*<br>

Criado o componente da barra de navegação da home com o React-Bootstrap, contendo os itens Home, Comparativo, Catálogo e Perfil, e uma função que desabilita o link da página em que o usuário já está.

---

### feat(BarradeNavegacao): Base para o Menu Hamburguer
*id: 8a855b6b410f7525793e8937f7ee45244a378834*<br>
***Autor: Vitor***<br>
*data: 19/10/2026*<br>

Criado o componente do menu hamburguer (pasta `OffCanva`), um menu lateral do React-Bootstrap que abre ao clicar em um ícone, ainda com texto de exemplo.

---

### feat(home): estrutura exemplo
*id: 9e5f55819449069a630c3659b5cb079feddd2ff9*<br>
***Autor: Vitor***<br>
*data: 19/10/2026*<br>

Adicionada na Home a estrutura de exemplo, dividida em cabeçalho, conteúdo principal e rodapé.

---

### feat(home): estrutura exemplo
*id: 4e32ecf8c2150995497bf6b984ce2404e01cc781*<br>
***Autor: Vitor***<br>
*data: 19/10/2026*<br>

Mesma estrutura de exemplo da Home do commit anterior, junto da instalação das dependências `bootstrap` e `react-bootstrap` no package.json. Os dois commits partem do mesmo ponto do histórico, o que gerou o merge seguinte.

---

### merge
*id: c34b48b513483014a0a858f6f441dae966934c31*<br>
***Autor: Vitor***<br>
*data: 19/10/2026*<br>

Correção de um problema de pull e o git pediu para dar um merge, por algum motivo. Resolveu!

---

### adding heroimage
*id: 945d889bb057e37f79ed8691ba2c2de4032df41e*<br>
***Autor: Vitor***<br>
*data: 19/10/2026*<br>

Criado o arquivo do componente HeroImage, que será a imagem de destaque da home. Por enquanto apenas com a estrutura inicial, ainda incompleto.

---

### fetch(menuHamburguer): ajustado tamanho do botão de menu
*id: 8ae037512869108b9bc93c80e5811aea499c72a2*<br>
***Autor: Vitor***<br>
*data: 20/10/2026*<br>

Integrado o menu hamburguer à barra de navegação e à Home, com o novo ícone `hamburger-menu.svg` e o tamanho do botão ajustado. Também foi importado o CSS do Bootstrap no main.tsx, o componente Home no App.tsx e corrigida a propriedade `page` da barra de navegação. Criado ainda o componente Menu, uma variação do menu lateral.

---

### docs(README): descrição da estrutura do projeto
*id: 05d4c025a3d93f753300974adf021fc006ea9da8*<br>
***Autor: Vitor***<br>
*data: 25/10/2026*<br>

Detalhada a estrutura do projeto e páginas no nosso README, listando nossas 5 telas (Home, Perfil, Modelo, Comparativo e Listas), como serão apresentadas, o fluxo de navegação entre elas e os protótipos, além de uma refatoração e organização na forma como estava escrito o README.

---

### docs(CONTRIBUICOES): criando documentação dos commits realizados
*id: e46d1fd2c82102887b1006bc4cbdd003e062685c*<br>
***Autor: Vitor***<br>
*data: 25/10/2026*<br>

Criação deste documento, sua estrutura base e texto inicial. Além de enviar as imagens utilizadas no README de exemplo das páginas na pasta `car-e-data/public`

---

### docs(README): estrutura do projeto e pastas
*id: d6c06d99099caf2db034a0855834d30a819f390b*<br>
***Autor: Vitor***<br>
*data: 26/10/2026*<br>

Adicionada no README a árvore de pastas planejada para o projeto, com a função de cada uma, e corrigida a numeração das seções. A Home também voltou ao esqueleto vazio, sem a barra de navegação e sem o `export default`.

---

### docs(CONTRIBUIÇÕES): conclusão do modelo do documento
*id: 5aa9c0f2c2013837156df06f05b2c07596e683b5*<br>
***Autor: Vitor***<br>
*data: 26/10/2026*<br>

Conclusão do modelo deste documento, com a convenção Conventional Commits, o gráfico de commits e as contribuições realizadas até então. Commit avaliado na Entrega 1.
