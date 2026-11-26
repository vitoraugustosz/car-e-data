// Descobre o código FIPE de cada modelo do marcas.ts. Rodar na pasta car-e-data:
//   node scripts/buscar-codigos-fipe.mjs                 (todos os modelos)
//   node scripts/buscar-codigos-fipe.mjs peugeot-206     (só os ids informados, para refazer falhas)
// Token (opcional): PowerShell → $env:FIPE_TOKEN="seu_token"; node scripts/buscar-codigos-fipe.mjs

const BASE = process.env.FIPE_BASE_URL ?? 'https://fipe.api.br/api/v2';
const TOKEN = process.env.FIPE_TOKEN ?? process.env.VITE_FIPE_TOKEN;
const MAX_CANDIDATOS = 10; // quantas versões testar por modelo (cada uma custa 1 requisição)
const PAUSA_MS = 250;
const EXCLUIR_SEMPRE = ['diesel', 'hdi'];

/*
  id: o mesmo de marcas.ts | marca: nome da marca | busca: palavras que o nome na FIPE precisa ter
  anos: do preferido ao menos preferido (o script tenta o primeiro em todas as versões antes do segundo)
  exclui: palavras que NÃO podem aparecer no nome (evita perua, picape, versão esportiva etc.)
  A versão escolhida é a primeira que a FIPE lista com o ano. Confira SEMPRE o nome impresso.
*/
const MODELOS = [
  // Fiat
  {
    id: 'fiat-palio',
    marca: 'fiat',
    busca: 'palio fire 1.0',
    anos: [2008, 2007, 2009, 2006, 2010],
    exclui: ['weekend', 'adventure'],
  },
  {
    id: 'fiat-uno',
    marca: 'fiat',
    busca: 'uno mille 1.0',
    anos: [2008, 2007, 2009, 2006, 2010],
    exclui: ['cargo'],
  },
  {
    id: 'fiat-marea',
    marca: 'fiat',
    busca: 'marea',
    anos: [2004, 2003, 2005, 2002, 2006, 2001],
    exclui: ['turbo', 'weekend'],
  },
  { id: 'fiat-punto', marca: 'fiat', busca: 'punto 1.4', anos: [2010, 2009, 2011, 2008, 2012] },
  { id: 'fiat-500', marca: 'fiat', busca: '500 1.4', anos: [2012, 2013, 2011, 2010, 2014] },
  {
    id: 'fiat-stilo',
    marca: 'fiat',
    busca: 'stilo 1.8',
    anos: [2008, 2007, 2009, 2006, 2005, 2010],
  },
  // Chevrolet
  {
    id: 'chevrolet-meriva',
    marca: 'chevrolet',
    busca: 'meriva 1.8',
    anos: [2008, 2007, 2009, 2006, 2010, 2011],
  },
  {
    id: 'chevrolet-corsa',
    marca: 'chevrolet',
    busca: 'corsa 1.0',
    anos: [2008, 2007, 2009, 2006, 2010],
    exclui: ['sed', 'sedan', 'pick', 'wagon'],
  },
  {
    id: 'chevrolet-vectra',
    marca: 'chevrolet',
    busca: 'vectra 2.0',
    anos: [2008, 2007, 2009, 2006, 2010],
    exclui: ['gt'],
  },
  {
    id: 'chevrolet-astra',
    marca: 'chevrolet',
    busca: 'astra 2.0',
    anos: [2008, 2007, 2009, 2006, 2010, 2011],
    exclui: ['wagon', 'conv'],
  },
  // Volkswagen (o Gol é o G2, "gol bola")
  {
    id: 'volkswagen-gol',
    marca: 'volkswagen',
    busca: 'gol 1.0',
    anos: [2002, 2001, 2003, 2000, 2004, 2005, 1999],
  },
  {
    id: 'volkswagen-fusca',
    marca: 'volkswagen',
    busca: 'fusca',
    anos: [1996, 1995, 1994, 1993, 1986, 1985, 1980],
  },
  {
    id: 'volkswagen-fox',
    marca: 'volkswagen',
    busca: 'fox 1.0',
    anos: [2008, 2007, 2009, 2010, 2006],
    exclui: ['cross', 'space'],
  },
  {
    id: 'volkswagen-polo',
    marca: 'volkswagen',
    busca: 'polo 1.6',
    anos: [2008, 2007, 2009, 2006, 2005, 2010],
    exclui: ['classic'],
  },
  // Ford
  { id: 'ford-ka', marca: 'ford', busca: 'ka 1.0', anos: [2008, 2007, 2009, 2010, 2006, 2005] },
  {
    id: 'ford-fiesta',
    marca: 'ford',
    busca: 'fiesta 1.0',
    anos: [2008, 2007, 2009, 2006, 2010],
    exclui: ['sed', 'sedan'],
  },
  {
    id: 'ford-focus',
    marca: 'ford',
    busca: 'focus 1.6',
    anos: [2008, 2007, 2009, 2006, 2010],
    exclui: ['sed', 'sedan'],
  },
  {
    id: 'ford-ecosport',
    marca: 'ford',
    busca: 'ecosport 1.6',
    anos: [2008, 2007, 2009, 2006, 2010, 2005],
  },
  // Renault
  {
    id: 'renault-megane',
    marca: 'renault',
    busca: 'megane 2.0',
    anos: [2009, 2008, 2010, 2007],
    exclui: ['grand', 'tour', 'cabrio'],
  },
  {
    id: 'renault-sandero',
    marca: 'renault',
    busca: 'sandero 1.6',
    anos: [2010, 2009, 2011, 2008, 2012],
    exclui: ['stepway', 'rs'],
  },
  {
    id: 'renault-clio',
    marca: 'renault',
    busca: 'clio 1.0 16v',
    anos: [2008, 2007, 2009, 2006, 2010, 2005],
    exclui: ['sed', 'sedan'],
  },
  {
    id: 'renault-laguna',
    marca: 'renault',
    busca: 'laguna 2.0',
    anos: [2001, 2000, 2002, 1999, 2003, 2004],
    exclui: ['grand', 'tour', 'nevada'],
  },
  {
    id: 'renault-scenic',
    marca: 'renault',
    busca: 'scenic 2.0',
    anos: [2008, 2007, 2009, 2006, 2010, 2005],
    exclui: ['grand'],
  },
  {
    id: 'renault-logan',
    marca: 'renault',
    busca: 'logan 1.6',
    anos: [2010, 2009, 2011, 2008, 2012],
    exclui: ['mcv'],
  },
  // Peugeot
  {
    id: 'peugeot-206',
    marca: 'peugeot',
    busca: '206 presence 1.4 5p',
    anos: [2008, 2007, 2009, 2006, 2005],
    exclui: ['sw', 'cc'],
  },
  {
    id: 'peugeot-307',
    marca: 'peugeot',
    busca: '307 1.6',
    anos: [2008, 2007, 2009, 2010, 2006, 2005],
    exclui: ['sw', 'cc', 'sedan'],
  },
  {
    id: 'peugeot-207',
    marca: 'peugeot',
    busca: '207 1.4',
    anos: [2010, 2009, 2011, 2008, 2012],
    exclui: ['sw', 'cc', 'passion', 'hoggar'],
  },
  {
    id: 'peugeot-106',
    marca: 'peugeot',
    busca: '106 1.0',
    anos: [1997, 1998, 1996, 1999, 2000, 1995],
  },
  // Citroën
  {
    id: 'citroen-c3',
    marca: 'citroen',
    busca: 'c3 1.4',
    anos: [2008, 2007, 2009, 2010, 2006],
    exclui: ['picasso', 'aircross', 'pluriel'],
  },
  {
    id: 'citroen-c4',
    marca: 'citroen',
    busca: 'c4 2.0',
    anos: [2010, 2009, 2011, 2008, 2012],
    exclui: ['picasso', 'lounge', 'pallas', 'vtr'],
  },
  {
    id: 'citroen-xsara-picasso',
    marca: 'citroen',
    busca: 'xsara picasso 1.6',
    anos: [2008, 2007, 2009, 2006, 2010, 2005],
  },
  {
    id: 'citroen-c3-picasso',
    marca: 'citroen',
    busca: 'c3 picasso 1.6',
    anos: [2012, 2011, 2013, 2014, 2015],
  },
  {
    id: 'citroen-xsara',
    marca: 'citroen',
    busca: 'xsara 1.6',
    anos: [2002, 2001, 2003, 2004, 2000, 2005],
    exclui: ['picasso', 'break'],
  },
];

class ErroHttp extends Error {
  constructor(status, caminho) {
    super(`${status} em ${caminho}`);
    this.status = status;
  }
}

const normalizar = (t) =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
const escapar = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Palavra inteira: "ka" não casa com "karmann", e "sed" não casa com "sedan". */
const temPalavra = (nome, palavra) =>
  new RegExp(`(^|[^a-z0-9])${escapar(palavra)}($|[^a-z0-9])`).test(nome);
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));

const cache = new Map();
function pedir(caminho) {
  const guardada = cache.get(caminho);
  if (guardada) return guardada;
  const promessa = (async () => {
    await pausa(PAUSA_MS);
    const cabecalhos = TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {};
    const resposta = await fetch(`${BASE}${caminho}`, { headers: cabecalhos });
    if (!resposta.ok) throw new ErroHttp(resposta.status, caminho);
    return resposta.json();
  })();
  cache.set(caminho, promessa);
  promessa.catch(() => cache.delete(caminho));
  return promessa;
}

async function resolver(m, marcas) {
  const marca = marcas.find((x) => normalizar(x.name).includes(normalizar(m.marca)));
  if (!marca) throw new Error(`marca "${m.marca}" não encontrada`);

  const palavras = normalizar(m.busca).split(' ');
  const excluir = [...EXCLUIR_SEMPRE, ...(m.exclui ?? [])].map(normalizar);
  const modelos = await pedir(`/cars/brands/${marca.code}/models`);
  const candidatos = modelos
    .filter((x) => {
      const nome = normalizar(x.name);
      return (
        palavras.every((p) => temPalavra(nome, p)) && !excluir.some((e) => temPalavra(nome, e))
      );
    })
    .slice(0, MAX_CANDIDATOS);
  if (candidatos.length === 0) throw new Error(`nenhum modelo com "${m.busca}"`);

  // Ano preferido primeiro: só cai para o ano seguinte se NENHUM candidato tiver o anterior.
  let achado = null;
  procura: for (const anoDesejado of m.anos) {
    for (const candidato of candidatos) {
      const anos = await pedir(`/cars/brands/${marca.code}/models/${candidato.code}/years`);
      const ano = anos.find((a) => a.code.startsWith(`${anoDesejado}-`));
      if (ano) {
        achado = { candidato, ano };
        break procura;
      }
    }
  }
  if (!achado) {
    const nomes = candidatos.map((c) => c.name).join(' | ');
    throw new Error(`nenhum candidato tem os anos ${m.anos.join('/')}. Candidatos: ${nomes}`);
  }

  const { candidato, ano } = achado;
  const veiculo = await pedir(
    `/cars/brands/${marca.code}/models/${candidato.code}/years/${ano.code}`,
  );
  const outros = candidatos.filter((c) => c.code !== candidato.code).map((c) => c.name);
  const aviso = outros.length > 0 ? `  // REVISAR, outros: ${outros.join(' | ')}` : '';
  return `  '${m.id}': { codigoFipe: '${veiculo.codeFipe}', anoFipe: '${ano.code}' }, // ${candidato.name}, ${ano.name}, ${veiculo.price}${aviso}`;
}

const idsPedidos = process.argv.slice(2);
const desconhecidos = idsPedidos.filter((id) => !MODELOS.some((m) => m.id === id));
if (desconhecidos.length > 0) {
  console.error(`Id(s) que não estão na lista MODELOS: ${desconhecidos.join(', ')}`);
  process.exit(1);
}
const lista = idsPedidos.length > 0 ? MODELOS.filter((m) => idsPedidos.includes(m.id)) : MODELOS;

const saida = [];
const refazer = [];
let paradaGeral = null;

try {
  const marcas = await pedir('/cars/brands');
  for (const [indice, m] of lista.entries()) {
    try {
      saida.push(await resolver(m, marcas));
    } catch (erro) {
      if (erro instanceof ErroHttp && [401, 403, 429].includes(erro.status)) {
        paradaGeral = erro;
        refazer.push(...lista.slice(indice).map((x) => x.id));
        break;
      }
      saida.push(`  // '${m.id}': FALHOU (${erro.message})`);
      refazer.push(m.id);
    }
  }
} catch (erro) {
  paradaGeral = erro;
  refazer.push(...lista.map((x) => x.id));
}

console.log(
  `export const codigosFipe: Record<string, { codigoFipe: string; anoFipe: string }> = {\n${saida.join('\n')}\n};`,
);

if (paradaGeral) {
  const motivo =
    paradaGeral.status === 429
      ? 'limite de requisições da FIPE atingido'
      : paradaGeral.status === 401 || paradaGeral.status === 403
        ? 'token recusado'
        : paradaGeral.message;
  console.error(`\nPAROU: ${motivo}.`);
}
if (refazer.length > 0) {
  console.error(`Para refazer só estes: node scripts/buscar-codigos-fipe.mjs ${refazer.join(' ')}`);
}
