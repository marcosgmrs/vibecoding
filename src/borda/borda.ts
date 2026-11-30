// =====================================================================
//  Lógica do middleware da Vercel. O /middleware.js da raiz é GERADO a partir
//  daqui por `npm run middleware` (a Vercel não empacota imports no runtime Node.js).
//  Fica dentro de src/ para os testes (borda.spec.ts) alcançarem.
//
//  Junta três ideias de outros projetos:
//  1. Prévia por aula para robôs de redes sociais (OPI-RJ): WhatsApp, LinkedIn
//     e cia. não executam JavaScript, então recebem um HTML mínimo com as
//     meta tags Open Graph da aula pedida.
//  2. Cartão no terminal (portfólio marc.os): `curl vibecoding.os.eti.br`
//     mostra a trilha; `curl vibecoding.os.eti.br/aula/1-1` mostra a aula.
//  3. sitemap.xml gerado dos próprios dados, sempre atualizado.
//
//  Pessoas no navegador seguem para o site normalmente (a função não retorna nada).
//  Os dados vêm do mesmo arquivo que o site usa: nada é copiado à mão.
// =====================================================================

import { MODULOS, type Aula, type Modulo } from '../app/dados/curso.data';

const SITE = 'https://vibecoding.os.eti.br';
const CAPA = `${SITE}/og-cover.png`;

// Só robôs de PRÉVIA (redes sociais e mensageiros). Buscadores como Google e Bing
// executam JavaScript e devem ver a página de verdade, então ficam de fora.
const ROBO =
  /(facebookexternalhit|facebookcatalog|whatsapp|telegrambot|slackbot|twitterbot|discordbot|linkedinbot|embedly|pinterest|redditbot|skypeuripreview|vkshare|quora link preview)/i;
const TERMINAL = /^(curl|wget|httpie|xh)\//i;
const POWERSHELL = /PowerShell\//i;

const TRILHA = MODULOS.flatMap((m) =>
  m.aulas.map((a, i) => ({ modulo: m, aula: a, numero: i + 1 })),
);

const dois = (n: string | number) => String(n).padStart(2, '0');

// ---------------------------------------------------------------- texto
const ENTIDADES: Record<string, string> = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"' };

const semTags = (html: string) =>
  html.replace(/<[^>]+>/g, '').replace(/&(lt|gt|amp|quot);/g, (e) => ENTIDADES[e]);

/** Trecho de texto (fora de <pre>): cada linha sem recuo, listas e citações marcadas */
function prosa(html: string): string {
  return semTags(
    html
      .replace(/<li>/g, '\n  • ')
      .replace(/<blockquote>\s*/g, '\n  > ')
      .replace(/<\/(p|h2|h3|ul|ol|blockquote)>/g, '\n')
      .replace(/<(h2|h3)>/g, '\n## '),
  )
    .split('\n')
    .map((l) => l.trim().replace(/^•/, '  •').replace(/^>/, '  >'))
    .join('\n');
}

/** HTML simples das aulas → texto corrido. Blocos <pre> mantêm o recuo original */
export function textoPuro(html: string): string {
  return html
    .split(/(<pre>[\s\S]*?<\/pre>)/)
    .map((parte) =>
      parte.startsWith('<pre>')
        ? '\n' +
          semTags(parte)
            .split('\n')
            .map((l) => `    ${l}`)
            .join('\n') +
          '\n'
        : prosa(parte),
    )
    .join('')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Primeiro parágrafo da aula, em até 160 caracteres (descrição da prévia) */
export function resumo(aula: Aula): string {
  const p = aula.conteudo.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? aula.titulo;
  const limpo = textoPuro(p).replace(/\s+/g, ' ');
  return limpo.length > 160 ? `${limpo.slice(0, 157).trimEnd()}…` : limpo;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------- robôs
interface Previa {
  titulo: string;
  descricao: string;
  url: string;
}

export function htmlDaPrevia({ titulo, descricao, url }: Previa): string {
  const t = esc(titulo);
  const d = esc(descricao);
  const u = esc(url);
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<title>${t}</title>
<meta name="description" content="${d}">
<link rel="canonical" href="${u}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Vibe Coding">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${u}">
<meta property="og:image" content="${CAPA}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${CAPA}">
</head><body><h1>${t}</h1><p>${d}</p><a href="${u}">Abrir no Vibe Coding</a></body></html>`;
}

export function previaDe(caminho: string): Previa | undefined {
  const [, tipo, id] = caminho.split('/');
  if (tipo === 'aula') {
    const item = TRILHA.find((t) => t.aula.id === id);
    if (!item) return undefined;
    return {
      titulo: `${item.aula.titulo} · Vibe Coding`,
      descricao: resumo(item.aula),
      url: `${SITE}/aula/${item.aula.id}`,
    };
  }
  if (tipo === 'modulos') {
    const m = MODULOS.find((x) => x.id === id);
    if (!m) return undefined;
    return {
      titulo: `Módulo ${m.id}: ${m.titulo} · Vibe Coding`,
      descricao: `${m.descricao} ${m.aulas.length} aulas.`,
      url: `${SITE}/modulos/${m.id}`,
    };
  }
  return undefined;
}

// ---------------------------------------------------------------- terminal
function pintor(cores: boolean) {
  const c = (codigo: string, t: string) => (cores ? `\x1b[${codigo}m${t}\x1b[0m` : t);
  return {
    ambar: (t: string) => c('38;2;245;158;11', t),
    forte: (t: string) => c('1', t),
    fraco: (t: string) => c('2', t),
  };
}

export function cartao(cores: boolean): string {
  const { ambar, forte, fraco } = pintor(cores);
  const total = TRILHA.length;
  const linhas = MODULOS.map(
    (m: Modulo) =>
      `   ${ambar(dois(m.id))}  ${m.titulo.padEnd(46)}${fraco(`${m.aulas.length} aulas`)}`,
  );
  return [
    '',
    `   ${forte('vibecoding')}${ambar('_')}   ${forte('Vibe Coding')}`,
    `                 Você descreve. A IA escreve. ${ambar('Você revisa.')}`,
    `                 ${fraco(`${MODULOS.length} módulos · ${total} aulas · material livre, em português`)}`,
    '',
    ...linhas,
    '',
    `   ${fraco('site'.padEnd(10))}${ambar(SITE)}`,
    `   ${fraco('ler aula'.padEnd(10))}curl ${SITE.replace('https://', '')}/aula/1-1`,
    `   ${fraco('código'.padEnd(10))}https://github.com/marcosgmrs/vibecoding`,
    '',
    '',
  ].join('\n');
}

export function aulaNoTerminal(id: string, cores: boolean): string | undefined {
  const i = TRILHA.findIndex((t) => t.aula.id === id);
  if (i < 0) return undefined;
  const { modulo, aula, numero } = TRILHA[i];
  const proxima = TRILHA[i + 1]?.aula;
  const { ambar, forte, fraco } = pintor(cores);
  const corpo = textoPuro(aula.conteudo)
    .split('\n')
    .map((l) => (l.startsWith('## ') ? forte(l.slice(3)) : l))
    .map((l) => `   ${l}`)
    .join('\n');
  return [
    '',
    `   ${ambar(`// módulo ${dois(modulo.id)} · aula ${numero} de ${modulo.aulas.length}`)}`,
    `   ${forte(aula.titulo)}`,
    '',
    corpo,
    '',
    ...(aula.aiTip ? [`   ${ambar('prompt para testar')}`, `   ${aula.aiTip}`, ''] : []),
    `   ${fraco('no navegador')}  ${SITE}/aula/${aula.id}`,
    ...(proxima
      ? [`   ${fraco('próxima')}       curl ${SITE.replace('https://', '')}/aula/${proxima.id}`]
      : []),
    '',
    '',
  ].join('\n');
}

// ---------------------------------------------------------------- sitemap
export function sitemap(): string {
  const urls = [
    '/',
    '/modulos',
    '/ferramentas',
    '/glossario',
    ...MODULOS.map((m) => `/modulos/${m.id}`),
    ...TRILHA.map((t) => `/aula/${t.aula.id}`),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u === '/' ? '/' : u}</loc></url>`).join('\n')}
</urlset>
`;
}

// ---------------------------------------------------------------- entrada
export function responder(request: Request): Response | undefined {
  const url = new URL(request.url);
  const ua = request.headers.get('user-agent') || '';

  if (url.pathname === '/sitemap.xml') {
    return new Response(sitemap(), {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  }

  const terminal = TERMINAL.test(ua);
  if (terminal || POWERSHELL.test(ua)) {
    const id = url.pathname.startsWith('/aula/') ? url.pathname.split('/')[2] : undefined;
    const texto = id ? aulaNoTerminal(id, terminal) : cartao(terminal);
    if (texto) {
      return new Response(texto, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-store',
          Vary: 'User-Agent',
        },
      });
    }
    return; // aula inexistente: segue para o site (que mostra o "não encontrada")
  }

  if (ROBO.test(ua)) {
    const previa = previaDe(url.pathname);
    if (previa) {
      return new Response(htmlDaPrevia(previa), {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
          Vary: 'User-Agent',
        },
      });
    }
  }

  return; // navegador: segue para o Angular
}
