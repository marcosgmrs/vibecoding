// Confere se os links externos do site ainda respondem.
// Uso: node scripts/verificar-links.mjs   (roda toda semana no GitHub Actions)
//
// Lê os arquivos de dados como texto e extrai as URLs https://. Sites que
// bloqueiam robôs (403/429) viram aviso, não erro: o link provavelmente está bom.
import { readFileSync } from 'node:fs';

const ARQUIVOS = ['src/app/dados/ferramentas.data.ts', 'src/app/dados/curso.data.ts'];
// fonts.* aparecem num exemplo de CSP da aula 8-6, não são links
const IGNORAR = [/vibecoding\.os\.eti\.br/, /exemplo\.com/, /seudominio/, /fonts\.(googleapis|gstatic)\.com/];

const urls = [
  ...new Set(
    ARQUIVOS.flatMap((arq) => readFileSync(arq, 'utf-8').match(/https:\/\/[^\s'"`<>);,]+/g) ?? []),
  ),
].filter((u) => !IGNORAR.some((r) => r.test(u)));

async function conferir(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(url, {
        method,
        redirect: 'follow',
        signal: AbortSignal.timeout(15000),
        headers: { 'user-agent': 'Mozilla/5.0 (verificador de links do vibecoding)' },
      });
      if (r.ok) return { url, status: r.status, nivel: 'ok' };
      if (method === 'GET') {
        const nivel = [401, 403, 429].includes(r.status) ? 'aviso' : 'erro';
        return { url, status: r.status, nivel };
      }
    } catch (e) {
      if (method === 'GET') return { url, status: e.name, nivel: 'erro' };
    }
  }
}

const resultados = await Promise.all(urls.map(conferir));
for (const r of resultados) {
  const marca = { ok: '✓', aviso: '!', erro: '✗' }[r.nivel];
  console.log(`${marca} ${String(r.status).padEnd(12)} ${r.url}`);
  if (r.nivel === 'aviso') console.log(`::warning::${r.url} respondeu ${r.status} (pode ser bloqueio de robôs)`);
  if (r.nivel === 'erro') console.log(`::error::${r.url} respondeu ${r.status}`);
}

const erros = resultados.filter((r) => r.nivel === 'erro').length;
console.log(`\n${urls.length} links conferidos, ${erros} com erro.`);
process.exit(erros ? 1 : 0);
