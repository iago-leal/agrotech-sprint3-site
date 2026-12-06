# Stack permitida na entrega

O site usa **só o que os capítulos das fases 1 a 4 ensinaram**. A Sprint 3 pedia isso com todas as letras («recursos apresentados nos capítulos até a Fase 3»); o enunciado da Sprint 4 repete a ideia ao resumir a entrega anterior («utilizando os recursos vistos até a fase corrente do curso») e a regra continua valendo. Antes de usar uma tag, atributo, classe, diretiva ou recurso de JavaScript, confira se ele está aqui. Se não estiver, prefira um que esteja ou combine com o grupo antes de usar.

A regra vale para o que vai na entrega: `dist/`, `src/` e `package.json`. Ferramentas de apoio que ficam fora do repositório, como a pasta `tmp/` do Iago, não entram no zip.

Fontes: a lista de capítulos do portal FIAP ON (fases 1 a 4 de 2026), os títulos dos vídeos e o texto dos e-books de cada capítulo. Revisado em 02/12/2026, com a leitura completa dos e-books de front-end e JavaScript das quatro fases; a contagem de cada recurso foi feita no texto dos e-books, não de memória.

## O que pode ser usado

| Camada | Recursos | Onde foi ensinado |
|---|---|---|
| HTML | Tags iniciais, semântica, box model, tabelas e formulários: campos de texto, e-mail, senha, número, data, cor e arquivo, textarea, select, datalist, botões, `fieldset` e `legend` | F1 cap. 2 e 4; F2 cap. 2 |
| Validação pelo HTML5 | Atributos `required`, `minlength`, `maxlength`, `placeholder`, `autocomplete` e `type="email"` | F2 cap. 2 |
| CSS | Estilos, box model, Flexbox (tamanho, ordem e gap), Grid e design responsivo com `@media` | F1 cap. 3 e 4; F2 cap. 3 |
| Tailwind CSS 4 | Ver a seção abaixo | F3 cap. 2 |
| JavaScript | Ver a seção abaixo | F2 cap. 8 e 9; F3 cap. 3 e 6; F4 cap. 5 |
| GitHub | Repositório, git, ramos e token de acesso pessoal | F2 cap. 13 |
| Node.js e npm | Instalação, comandos básicos, scripts no `package.json` e deploy **local** | F3 cap. 2; F4 cap. 2 |

### Tailwind CSS 4 (F3 cap. 2)

- Instalação com Node.js e npm, CLI do Tailwind e script de execução com `--watch`; extensão Tailwind CSS IntelliSense no editor.
- `@import "tailwindcss";` no CSS de entrada e a diretiva `@theme`, com variáveis nos grupos `--color-*` (cores) e `--font-*` (fontes). É assim que a paleta e as fontes do Calibra estão definidas em `src/input.css`.
- Valores arbitrários entre colchetes, com moderação: o e-book alerta que o excesso compromete a padronização. Prefira as cores e fontes com nome.
- Tipografia: família, tamanho, peso, alinhamento, decoração, caixa e quebra de texto; fontes importadas do Google Fonts.
- Largura, altura e tamanho; margem e espaçamento interno; borda; contêiner e box model.
- Fundos (backgrounds), Flexbox e Grid.
- Design responsivo com os prefixos de tela, como `md:` e `lg:`.
- Estados de hover e transições.
- Diretiva `@apply`.
- Modo escuro, com `@custom-variant`.

### JavaScript

| Assunto | Recursos | Onde |
|---|---|---|
| Integração com a página | Inserir o script no HTML, ler dados digitados e mostrar o resultado | F2 cap. 8; F3 cap. 3 |
| Variáveis e tipos | `let`, `const`, `typeof`, template string, caixas de diálogo | F3 cap. 3 |
| Operadores | Aritméticos, relacionais, lógicos, incremento e decremento, atribuição | F3 cap. 3 |
| Strings | `length`, `toUpperCase`, `toLowerCase`, `trim`, `includes`, `split` | F3 cap. 3 |
| Strings, operações | Concatenação, busca com `indexOf`, prefixos e sufixos com `startsWith` e `endsWith`, subpalavras com `slice` e `substring`, extração com `split`, substituição com `replace` | F2 cap. 9 |
| Objetos nativos | `String`, `Math` (inclusive `Math.random`), `Date` | F3 cap. 3 |
| Decisão e repetição | `if`/`else`, `switch`, `for`, `while`, `do...while` | F3 cap. 3; F4 cap. 5 |
| Funções | Declaração, expressão, arrow function, callback; procedimento e função com parâmetros e retorno | F3 cap. 3; F4 cap. 10 (em pseudocódigo e Python) |
| Coleções | Arrays (manipulação e iteração) e objetos | F3 cap. 3 |
| DOM | `querySelector`, `getElementById`, `textContent`, `innerHTML`; selecionar e alterar um elemento ou um grupo deles; `classList` | F3 cap. 2, 3 e 6; F4 cap. 5 |
| Eventos | `addEventListener` e `onclick`; mouse (`click`, `mouseenter`, `mouseout`); teclado (`keydown`, `keyup`); campo (`input`); a tabela de eventos do F3 cap. 3 cita também `submit`, `change`, `reset`, `load` e `scroll` | F3 cap. 3; F4 cap. 5 |
| Módulos | Módulos e montagem do front-end | F3 cap. 6 |

## O que fica de fora

Nenhum dos e-books lidos ensina os recursos abaixo. Usá-los arrisca a nota.

- **Expressão regular**, inclusive o atributo `pattern` do HTML. Nenhuma ocorrência nas quatro fases. Atenção: o campo de telefone do Fale Conosco da Sprint 3 usa `pattern` e precisa ser revisto.
- **Validação programada pelo navegador**: `setCustomValidity`, `checkValidity` e a propriedade `validity`.
- **`preventDefault`.** Nenhum e-book o mostra, mas o evento `submit` é ensinado, e sem ele a página recarrega ao enviar o formulário. É o único recurso de fora que a Sprint 4 parece exigir; use-o uma vez, só no envio do Fale Conosco, e combine com o grupo.
- **TypeScript e React no site.** O F4 cap. 2 ensina TypeScript com compilação, e anuncia o React como próximo passo, mas o site é HTML, CSS e JavaScript publicado sem build; trazer TypeScript exigiria etapa de compilação e não é pedido.
- **Requisições à rede** (`fetch`), **armazenamento no navegador** (`localStorage`, `sessionStorage`) e APIs externas.
- **Métodos de array funcionais** (`filter`, `map`, `reduce`, `forEach`) não aparecem nos e-books das fases 2 e 4; prefira `for` e `while`. (Inferência: o F3 cap. 3 fala em «iteração de arrays» e não foi recontado aqui.)
- Bootstrap, frameworks e bibliotecas de JavaScript (Vue, jQuery e afins).
- Configurações do Tailwind que o e-book não mostra: arquivo `tailwind.config.js`, plugins, `@layer` e `@source`.
- Pré-processadores e empacotadores (Sass, Vite, Webpack).

### O deploy público

Nenhum capítulo ensina a publicar o site na internet: o F4 cap. 2 ensina só o deploy **local**, e o F2 cap. 13 ensina git e GitHub sem o GitHub Pages. Quem pede o deploy é o próprio enunciado, no Anexo II, com vídeos de apoio. Por isso ele é exigência da entrega, não recurso proibido. Prefira o caminho mais simples, que não mexe no código: publicar a pasta `dist/` como está.

## Como a Sprint 4 cabe nessa stack

| Requisito | Com o que fazer |
|---|---|
| Nome, mensagem e e-mail não podem ficar em branco | `required` (F2 cap. 2) e, no JavaScript, `trim()` e `length` (F3 cap. 3) |
| Nome com sobrenome, cada parte com ao menos duas letras | `trim()` e `split(" ")` para separar as partes, um `for` para conferir o `length` de cada uma (F3 cap. 3; F2 cap. 9; F4 cap. 5) |
| E-mail em formato válido | `type="email"` (F2 cap. 2) e uma conferência com `indexOf("@")`, `includes(".")` e `slice` (F2 cap. 9; F3 cap. 3), sem expressão regular |
| Mensagem com no máximo 500 caracteres | `maxlength="500"` (F2 cap. 2); se quiser, um contador ao vivo com o evento `input` e `length` (F4 cap. 5) |
| Mensagens de erro claras | `textContent` num elemento ao lado do campo e `classList` para destacá-lo (F3 cap. 2 e 3) |
| Funcionalidade nova | Algo feito com eventos de mouse ou teclado (F4 cap. 5), que é o conteúdo novo de JavaScript da fase 4 |

## Capítulos de referência

| Fase | Cap. | Título | Disciplina |
|---:|---:|---|---|
| 1 | 2 | Desenvolvimento Web e HTML: Conceitos e Tags Iniciais | Front-end Design |
| 1 | 3 | Estilos com CSS | Front-end Design |
| 1 | 4 | Box Model e Semântica | Front-end Design |
| 2 | 2 | Tabelas e Formulários | Front-end Design |
| 2 | 3 | Flex/Grid e Design Responsivo | Front-end Design |
| 2 | 8 | Utilizando o front integrando o JavaScript com HTML 5 | Web Development |
| 2 | 9 | Avançando no front-end técnico | Web Development |
| 2 | 13 | O fantástico mundo do GitHub | (sem disciplina) |
| 3 | 1 | Executando um projeto | (sem disciplina) |
| 3 | 2 | Tailwind CSS | Front-end Design |
| 3 | 3 | Javascript | Front-end Design |
| 3 | 6 | Já sabe programar JavaScript? Então vamos utilizar | Web Development |
| 4 | 1 | O show não pode parar | (abertura da fase) |
| 4 | 2 | NodeJS, TypeScript | Web Development (inferido) |
| 4 | 5 | JavaScript e suas funções | Web Development (inferido) |
| 4 | 10 | Lógica para programar | Computational Thinking with Python (inferido) |

Os demais capítulos das fases 1 a 4 tratam de engenharia de software, requisitos, UML, arquitetura, matemática, Python, hardware, eletrônica digital e comunicação (o F4 cap. 6, «Pitch e técnicas de apresentação», ajuda no vídeo), e não acrescentam recursos ao site.
