# 🛠️ Tecnologias Angular 18+ no Vibe Coding

Este documento detalha as escolhas técnicas e padrões semânticos utilizados no desenvolvimento deste site educacional.

## 1. Componentes Standalone e Arquitetura
Abandonamos o padrão de `NgModules` em favor de **Standalone Components**. 
- **Vantagem:** Menos boilerplate e componentes mais fáceis de testar e reutilizar.
- **Semântica:** Cada componente (ex: `AulaCard`) é autossuficiente, importando apenas o que precisa (como o `RouterLink`).

## 2. Signals: A Nova Reatividade
O projeto utiliza **Signals** para gerenciar o estado, substituindo o paradigma puramente baseado em Observables para estados síncronos.

### `input()` e `input.required()`
Utilizamos a nova API de Signal Inputs. No `AulaCard`, o input é reativo:
```typescript
aula = input.required<AulaInfo>();
```
Isso garante que o Angular detecte mudanças de propriedade de forma muito mais eficiente que o antigo `@Input()`.

### `computed()` para Dados Derivados
Na página de `Aula`, utilizamos `computed()` para buscar a aula atual sempre que o ID na URL muda:
```typescript
aula = computed(() => this.cursoService.getAula(this.id()));
```
**Por que?** Se o Signal `id()` mudar, o Angular recalcula automaticamente a aula, a próxima aula e a anterior, sem necessidade de lógica manual de "subscribe/unsubscribe".

## 3. Roteamento Inteligente
Configuramos o roteador com `withComponentInputBinding()`. 
- **Técnica:** Isso permite que o parâmetro `:id` da rota seja injetado diretamente em um `input()` com o mesmo nome no componente. 
- **Resultado:** Código mais limpo, eliminando a necessidade de injetar `ActivatedRoute` manualmente para buscar parâmetros simples.

## 4. Renderização de Conteúdo Dinâmico (`[innerHTML]`)
Como o **Vibe Coding** foca em conteúdo escrito e roteiros, usamos o binding de propriedade `[innerHTML]`.
- **Sanitização:** No `AulaComponent`, utilizamos o `DomSanitizer` (via `bypassSecurityTrustHtml`) para permitir que tags HTML como `<code>` e `<blockquote>` vindas do `CursoService` sejam renderizadas com segurança.
- **CSS Deep:** Utilizamos o seletor `::ng-deep` no CSS do componente de aula para estilizar tags HTML que não estão explicitamente no template, mas que aparecem via `innerHTML`.

## 5. Control Flow Nativo (`@if`, `@for`)
Substituímos diretivas estruturais antigas (`*ngIf`, `*ngFor`) pelo novo **Control Flow** do Angular.
```html
@if (aula()) { ... }
@for (item of lista; track item.id) { ... }
```
- **Performance:** O novo motor de visualização não exige o import do `CommonModule` e é processado mais rápido pelo compilador.

## 6. Identidade Visual e UX
- **Âmbar (#f59e0b):** Cor primária focada em legibilidade no Dark Mode.
- **Semântica de Ação:** Alteramos o botão de "Assistir" para **"Ver"**, alinhando a interface ao fato de o conteúdo ser baseado em leitura e código, e não em vídeos.

## 7. Sanitização de HTML e Segurança
Como o conteúdo das aulas vem do `CursoService` com tags HTML (como `<h3>`, `<code>`, `blockquote`), o Angular por padrão bloqueia estilos e atributos por segurança (XSS).
- **Técnica:** Utilizamos o `DomSanitizer` para marcar o conteúdo como confiável após processamento.
- **Boas Práticas:** Isso permite que o "Vibe" da aula seja preservado, mantendo a formatação rica sem comprometer a integridade da aplicação.

## 8. Navegação Reativa com Computed Signals
A alternância entre "Aula Anterior" e "Próxima Aula" é gerenciada por `computed()` signals:
```typescript
proxima = computed(() => this.cursoService.getProximaAula(this.id()));
```
Isso garante que, ao clicar em "Próxima", o ID da URL mude e toda a página (título, conteúdo e botões) se atualize instantaneamente sem recarregar o componente ou criar bugs de estado.