// Middleware da Vercel: roda na borda, ANTES do Angular.
// Prévia das aulas para redes sociais, cartão no `curl` e sitemap.xml.
// A lógica (e os testes) ficam em src/borda/borda.ts.
import { responder } from './src/borda/borda';

// runtime Node.js: o "edge" foi descontinuado pela Vercel (mesma correção do portfólio)
export const config = {
  matcher: ['/', '/aula/:id', '/modulos/:id', '/sitemap.xml'],
  runtime: 'nodejs',
};

export default function middleware(request: Request) {
  return responder(request);
}
