# Como a nota de um carro é calculada

Exemplo completo: **Peugeot 307**, usando os dados de `src/data/notas.ts`.
Os valores marcados `[inventado]` nesse arquivo não vieram de pesquisa; servem só para mostrar o caminho.

A nota final (`geral`) vem de **três índices**, cada um de 0 a 10:

```
Custo (50%)  +  Manutenção (25%)  +  Adequação (25%)   →   Nota geral
```

Os três são combinados por **média geométrica**: `F = Custo^0,5 · Manutenção^0,25 · Adequação^0,25`.
Na prática, um índice muito ruim puxa a nota final para baixo mais do que numa média comum.

Tudo está em `src/utils/notas.ts`. Os limites e pesos ficam em `PARAMETROS_NOTA`, no topo do arquivo.

---

## 1. Índice de custo → 6,64

Mede o quanto o carro pesa no bolso, em duas partes: **custo por mês (K)** e **dinheiro necessário para começar (capital inicial)**.

| Passo                   | Conta                                               | Resultado         |
| ----------------------- | --------------------------------------------------- | ----------------- |
| Litros por mês          | 600 km cidade ÷ 9 km/l + 400 km estrada ÷ 12,5 km/l | 66,7 l + 32 l     |
| Combustível (Cg)        | 98,7 l × R$ 6,47                                    | **R$ 638,37/mês** |
| Custo inicial (C0)      | R$ 18.500 × 1,03 (3% de burocracia)                 | R$ 19.055         |
| Revenda em 5 anos (V_H) | 18.500 × (1 − 0,07)^5                               | R$ 12.870         |
| Perda de valor por mês  | (19.055 − 12.870) ÷ 60 meses                        | R$ 103,08/mês     |
| Manutenção por mês      | (1.696 + 307) ÷ 12                                  | R$ 166,92/mês     |
| **K**                   | 103,08 + 166,92 + 638,37                            | **R$ 908,37/mês** |
| Capital inicial         | C0 + maior reparo plausível = 19.055 + 6.000        | R$ 25.055         |

Cada valor vira uma nota de 0 a 10 por uma régua linear (`notaMenorMelhor`):

- K: R$ 600 → nota 10, R$ 1.600 → nota 0. R$ 908 fica em **6,92**.
- Capital: R$ 10.000 → nota 10, R$ 50.000 → nota 0. R$ 25.055 fica em **6,24**.

```
Custo = 0,60 · 6,92 + 0,40 · 6,24 = 6,64
```

## 2. Índice de manutenção → 4,84

Não fala de reais, fala de **dor de cabeça**: quebra, peça difícil, carros mal cuidados à venda.

1. **M**: média ponderada das quatro notas (0 a 10), dividida por 10.
   Pesos: confiabilidade 0,35, simplicidade 0,15, peças 0,20, mão de obra 0,20 (somam 0,90; o código divide pela soma).
   (5,5·0,35 + 5·0,15 + 6,5·0,20 + 6·0,20) ÷ 0,90 = 5,75 → **M = 0,575**
2. **σ** (conservação no mercado): anúncios bons ÷ total = (80 − 22) ÷ 80 = **0,725**
3. **Mn = M · (1 − M + M·σ)** = 0,575 · (1 − 0,575 + 0,575·0,725) = 0,484 → **4,84**

O σ funciona como um "desconto": quanto mais anúncios ruins, mais a nota cai.

## 3. Índice de adequação → 7,04

Aqui entram duas metades, e a nota é a **raiz do produto** (média geométrica):

```
Adequação = √(A_concreta · A_subjetiva)
```

**A_concreta = 7,49**: média ponderada de seis itens.

| Item           |                         Nota usada | Peso |
| -------------- | ---------------------------------: | ---: |
| Esforço diário |                                7,0 | 0,32 |
| Tecnologia     |                                5,5 | 0,17 |
| Conforto       |                                7,5 | 0,20 |
| Potência       | 10 (110 cv ≥ 100 cv de referência) | 0,14 |
| Espaço interno |                                8,0 | 0,10 |
| Porta-malas    | 9,74 (341 l ÷ 350 l de referência) | 0,04 |

Potência e porta-malas usam `notaPorReferencia`: `10 · min(1, valor ÷ referência)`. Passou da referência, é 10.

**A_subjetiva = 6,63**: as notas que a equipe define "no martelo".

| Item           | Nota | Peso |
| -------------- | ---: | ---: |
| Aparência      |  7,5 | 0,25 |
| Desejabilidade |  6,0 | 0,45 |
| História       |  6,5 | 0,10 |
| Conceito       |  7,0 | 0,20 |

```
Adequação = √(7,49 · 6,63) = 7,04
```

## 4. Nota geral → 6,23

```
F = 6,64^0,5 · 4,84^0,25 · 7,04^0,25 = 6,23
```

---

## Como cadastrar um modelo novo

1. Copie o bloco-modelo comentado no topo de `src/data/notas.ts` e troque a chave pelo `id` do modelo (o mesmo de `marcas.ts`).
2. Preencha os campos. **Se um campo faltar, a nota daquela área fica "—"** e `calcularNotas(...).pendencias` lista o que falta (ex.: `adequacao.conceito`).
3. Notas de 0 a 10 são da equipe; valores em reais, km/l, cv e litros vêm de pesquisa ou da FIPE.

## O que vem da FIPE e o que não vem

A FIPE só fornece **preço** e **depreciação anual**. Isso substitui o bloco `mercado` do modelo:

```ts
const veiculo = await buscarHistoricoPorCodigoFipe('005340-6', '2008-1'); // código e ano só ilustrativos
const mercado = referenciaMercadoDoHistorico(veiculo.priceHistory);
notasDoModelo(modelo, mercado); // a FIPE tem prioridade sobre o `mercado` manual
```

Todo o resto (consumo, manutenção, confiabilidade, aparência etc.) continua cadastrado à mão em `notas.ts`.
