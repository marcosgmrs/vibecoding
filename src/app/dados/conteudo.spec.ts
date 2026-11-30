// =====================================================================
//  Contrato do conteúdo (mesma ideia do CI da OPI API: se o formato que
//  o site espera regredir, o teste falha antes do deploy).
//  Cada mensagem diz exatamente o que corrigir.
// =====================================================================
import { readFileSync } from 'node:fs';
import { MODULOS } from './curso.data';
import { CATEGORIAS, FERRAMENTAS } from './ferramentas.data';

const AULAS = MODULOS.flatMap((m) => m.aulas.map((a) => ({ ...a, modulo: m.id })));

/** Tags que o CSS .prosa sabe estilizar (e que o sanitizador do Angular mantém) */
const TAGS_PERMITIDAS = new Set([
  'h2',
  'h3',
  'p',
  'ul',
  'ol',
  'li',
  'strong',
  'em',
  'code',
  'pre',
  'blockquote',
  'span',
  'br',
  'a',
]);

describe('Conteúdo do curso', () => {
  it('módulos numerados em sequência, a partir de 1', () => {
    expect(MODULOS.map((m) => m.id)).toEqual(MODULOS.map((_, i) => String(i + 1)));
  });

  it('nenhuma aula com id repetido', () => {
    const ids = AULAS.map((a) => a.id);
    const repetidos = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(repetidos, `ids repetidos: ${repetidos.join(', ')}`).toEqual([]);
  });

  it('id da aula combina com o módulo e segue a ordem (4-1, 4-2, ...)', () => {
    for (const m of MODULOS) {
      m.aulas.forEach((a, i) => {
        expect(a.id, `aula na posição ${i + 1} do módulo ${m.id}`).toBe(`${m.id}-${i + 1}`);
      });
    }
  });

  it('toda aula tem título e conteúdo de verdade', () => {
    for (const a of AULAS) {
      expect(a.titulo.trim().length, `título vazio na aula ${a.id}`).toBeGreaterThan(5);
      const texto = a.conteudo.replace(/<[^>]+>/g, '').trim();
      expect(texto.length, `aula ${a.id} está curta demais ou vazia`).toBeGreaterThan(120);
    }
  });

  it('o HTML das aulas usa só as tags permitidas', () => {
    for (const a of AULAS) {
      const tags = [...a.conteudo.matchAll(/<\/?([a-z0-9]+)/gi)].map((t) => t[1].toLowerCase());
      const proibidas = [...new Set(tags.filter((t) => !TAGS_PERMITIDAS.has(t)))];
      expect(proibidas, `aula ${a.id} usa <${proibidas.join('>, <')}>`).toEqual([]);
    }
  });

  it('tags de abertura e fechamento batem (sem HTML quebrado)', () => {
    for (const a of AULAS) {
      for (const tag of [
        'p',
        'ul',
        'ol',
        'li',
        'pre',
        'blockquote',
        'h2',
        'h3',
        'code',
        'strong',
      ]) {
        const abre = a.conteudo.match(new RegExp(`<${tag}[\\s>]`, 'g'))?.length ?? 0;
        const fecha = a.conteudo.match(new RegExp(`</${tag}>`, 'g'))?.length ?? 0;
        expect(fecha, `aula ${a.id}: <${tag}> abre ${abre} e fecha ${fecha}`).toBe(abre);
      }
    }
  });

  it('prompts para testar seguem o formato "Peça à IA: ..."', () => {
    for (const a of AULAS.filter((x) => x.aiTip)) {
      expect(a.aiTip, `aula ${a.id}`).toMatch(/^Peça à IA: ".+"$/s);
    }
  });
});

describe('Ferramentas', () => {
  it('nomes únicos', () => {
    const nomes = FERRAMENTAS.map((f) => f.nome);
    expect(new Set(nomes).size).toBe(nomes.length);
  });

  it('links válidos e com HTTPS', () => {
    for (const f of FERRAMENTAS) {
      expect(() => new URL(f.link), f.nome).not.toThrow();
      expect(f.link, f.nome).toMatch(/^https:\/\//);
    }
  });

  it('toda categoria tem ferramenta e toda ferramenta tem categoria conhecida', () => {
    const ids = CATEGORIAS.map((c) => c.id);
    for (const f of FERRAMENTAS) expect(ids, f.nome).toContain(f.categoria);
    for (const c of CATEGORIAS) {
      expect(
        FERRAMENTAS.some((f) => f.categoria === c.id),
        `categoria ${c.id} vazia`,
      ).toBe(true);
    }
  });
});

describe('Glossário (public/assets/glossario.json)', () => {
  const termos: { termo: string; definicao: string }[] = JSON.parse(
    readFileSync('public/assets/glossario.json', 'utf-8'),
  );

  it('é uma lista de { termo, definicao } preenchidos', () => {
    expect(termos.length).toBeGreaterThan(20);
    for (const t of termos) {
      expect(Object.keys(t).sort()).toEqual(['definicao', 'termo']);
      expect(t.termo.trim(), JSON.stringify(t)).not.toBe('');
      expect(t.definicao.trim().length, t.termo).toBeGreaterThan(20);
    }
  });

  it('sem termos repetidos (ignorando maiúsculas)', () => {
    const nomes = termos.map((t) => t.termo.toLowerCase());
    const repetidos = nomes.filter((n, i) => nomes.indexOf(n) !== i);
    expect(repetidos).toEqual([]);
  });
});
