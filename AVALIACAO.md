# Avaliação

Avaliação do projeto da disciplina Programação Frontend II.

**Equipe:** 7  
**Integrantes:** Vitor Augusto da Silva e Raul Teodoro  
**Repositório:** `fe2-2026-2-projeto-equipe-7`  
**Projeto:** Car&Data  
**Nota provisória:** 8,5

| etapa         | commit    | data       | entrega    | peso |                   nota |
| ------------- | --------- | ---------- | ---------- | ---: | ---------------------: |
| proposta      | `efcba64` | 14/10/2026 | 17/10/2026 |    — | parcialmente corrigida |
| entrega 1     | `5aa9c0f` | 25/10/2026 | 26/10/2026 |  7,5 |                    6,5 |
| recuperação 1 | `3bb6aee` | 01/11/2026 | 01/11/2026 |  7,5 |                    8,5 |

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
