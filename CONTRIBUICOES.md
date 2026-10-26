# Contribuições

Esse documento organiza todas as constribuções realizadas por cada integrante do projeto, em ordem cronoólogica. Cada contribuição nesse documento deve informar o código hash do commit, mensagem do mesmo e uma explicaç~çao básica do que foi realizado. Além do gráfico atualizado do mapa de commits em cada branch.

Esse projeto deve utilizar a convenção de mensagens de commit *Conventional Commits*, na intenção de deixar as mudanças claras, sem a necessidade de abrir este documento para compreeender cada alteração, a todo momento. SEndo necessário sua leitura apenas para maiores especificações e linhas de código alteradas

## Convenção Conventional Commits   

A mensagem de commit deverá seguir o formato
```bash
commmit -m "<tipo>(escopo): <descrição>"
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
commit id: "e9c8e1d" tag: "Avaliação"
commit id: "efcba64"
commit id: "e6e8b20"
commit id: "5088051"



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

Adicionado no README nossa proposta do projeto para avaliação do professor

---

### docs: correção exigida pelo professor na proposta
*id: efcba64d2b15d26e7e1ed01d30f5bef3d85eafbc*<br>
***Autor: Vitor***<br>
*data: 17/10/2026*<br>

---

### feat: vite e react do projeto
*id: e6e8b2099273e67ab70e6ee7565542c4c25cdbdf*<br>
***Autor: Vitor***<br>
*data: 18/10/2026*<br>

___

### feat(BarradeNavegacao): Base do nav do home
*id: 508805123fa07d3225a9ebd9f6eb5387400f9d57*<br>
***Autor: Vitor***<br>
*data: 18/10/2026*<br>

---
### feat(BarradeNavegacao): Base para o Menu Hamburguer
*id: 8a855b6b410f7525793e8937f7ee45244a378834*<br>
***Autor: Vitor***<br>
*data: 18/10/2026*<br>

---
### feat(home): estrutura exemplo
*id: 4e32ecf8c2150995497bf6b984ce2404e01cc781*<br>
***Autor: Vitor***<br>
*data: 18/10/2026*<br>

---
### merge
*id: c34b48b513483014a0a858f6f441dae966934c31*<br>
***Autor: Vitor***<br>
*data: 18/10/2026*<br>

Correção de um problema de pull e o git pediu para dar um merge, por algum motivo. Resolveu!
---
### adding heroimage
*id: 945d889bb057e37f79ed8691ba2c2de4032df41e*<br>
***Autor: Vitor***<br>
*data: 18/10/2026*<br>

---
### fetch(menuHamburguer): ajustado tamanho do botão de menu
*id: 8ae037512869108b9bc93c80e5811aea499c72a2*<br>
***Autor: Vitor***<br>
*data: 18/10/2026*<br>

---
### docs(README): descrição da estrutura do projeto
*id: 05d4c025a3d93f753300974adf021fc006ea9da8*<br>
***Autor: Vitor***<br>
*data: 25/10/2026*<br>

Detalhada a estrutura do projeto e páginas no nosso README, listando nossas telas que teremos, como serão apresentadas, além de uma refatoração e organização na forma como estava escrito o README. 

---

### docs(CONTRIBUICOES): criando documentação dos commits realizados
*id: e46d1fd2c82102887b1006bc4cbdd003e062685c*<br>
***Autor: Vitor***<br>
*data: 25/10/2026*<br>

Criação deste documento, sua estrutura base e texto inicial. Além de enviar as imagens utilizadas no README de exemplo das páginas na pasta ``car-e-data/public``