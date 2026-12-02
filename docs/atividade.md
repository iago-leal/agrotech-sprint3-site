# Escopo da atividade: AgroTech, Sprint 4

Requisitos da «ATIVIDADE – AGROTECH - Sprint4» (FIAP ON, fase 4 de 2026, «Front-end, lógica e projeto em um único lugar»), atividade 682752, lidos no portal em 02/12/2026. O enunciado completo está no portal; esta lista serve para conferir a entrega item por item.

**Prazo:** terça-feira, 08/12/2026, às 23h59, pelo portal. Aberta desde 12/11. Entrega com até 3 dias de atraso vale no máximo 70% da nota, e o arquivo não pode ser trocado depois do fechamento ou da correção. A fase termina em 11/12.

**Ponto de partida:** o site da Sprint 3, neste mesmo repositório (ramo `main`). A Sprint 4 o evolui, com cada integrante num ramo com o próprio nome e pull request para o `main`; não é um site novo. O escopo da Sprint 3 continua no histórico do git.

**Só o que o curso ensinou:** cada requisito abaixo tem caminho com recursos das fases 1 a 4; a tabela «Como a Sprint 4 cabe nessa stack», em [`stack.md`](stack.md), diz qual.

## Requisitos do site

### Fale Conosco: validação por campo

Ao menos três campos; outros podem ser acrescentados.

| # | Campo | Regra | Situação no site da Sprint 3 |
|---:|---|---|---|
| F1 | Nome completo | Não pode ficar em branco | Cumpre (`required`) |
| F2 | Nome completo | Exige nome e sobrenome, não só um nome | **Falta** |
| F3 | Nome completo | Nome e sobrenome com ao menos duas letras cada | **Falta** (hoje só `minlength="3"` no campo inteiro) |
| F4 | E-mail | Não pode ficar em branco | Cumpre (`required`) |
| F5 | E-mail | Formato válido | Cumpre em parte (`type="email"` aceita `a@b`; convém regra própria) |
| F6 | Mensagem | Não pode ficar em branco | Cumpre (`required`) |
| F7 | Mensagem | No máximo 500 caracteres | **Falta** (`maxlength` ausente) |
| F8 | Página | Herda a identidade visual e os padrões das demais | Cumpre |

A Sprint 3 pedia validação pelo HTML5; a Sprint 4 descreve regras (nome com sobrenome) que só o JavaScript resolve, numa fase intitulada «lógica». Expressão regular e o atributo `pattern` não foram ensinados: o nome se confere com `trim`, `split` e `length`, e o e-mail com `indexOf` e `includes`. O campo de telefone da Sprint 3 usa `pattern` e precisa ser revisto. As mensagens de erro devem ser claras, o que também conta para a usabilidade (U6).

### Nova funcionalidade

| # | Requisito |
|---:|---|
| N1 | Em alguma página, ao menos uma funcionalidade nova, além das do Fale Conosco |

O enunciado não diz se as interações já entregues na Sprint 3 (painel de talhões, envio de laudo) contam como «nova». Por segurança, a funcionalidade deve ser feita nesta sprint.

### Usabilidade (Anexo I)

| # | Critério | Como conferir |
|---:|---|---|
| U1 | Simples e intuitivo | Alguém de fora entende como navegar sem explicação |
| U2 | Navegação clara | Menus organizados, botões visíveis e consistentes em todas as páginas |
| U3 | Carregamento rápido | Lighthouse de desempenho no deploy |
| U4 | Design responsivo | Celular, tablet e computador |
| U5 | Comunicação clara | Textos objetivos e legíveis |
| U6 | Evitar erros e frustrações | Mensagens claras nos formulários, nenhum link ou página quebrada |

### Deploy (Anexo II)

| # | Requisito |
|---:|---|
| D1 | O site publicado num endereço público, que o professor abre sem rodar nada localmente |

O Anexo II explica o que é deploy, e o roteiro de entrega pede o link dele no PDF. O enunciado não indica serviço; o repositório da Sprint 3 já está no GitHub, e o GitHub Pages não está ativado nele.

## Requisitos do pitch-vídeo

| # | Requisito |
|---:|---|
| V1 | Até 3 minutos |
| V2 | Mostra os testes do Fale Conosco |
| V3 | Mostra a(s) funcionalidade(s) nova(s) |
| V4 | Publicado numa plataforma de vídeo (por exemplo, o YouTube), com o link na Home |
| V5 | O arquivo do vídeo não é enviado |

Diferente da Sprint 3, o vídeo não é mais de navegação: é de demonstração dos testes e do que há de novo.

## Como se entrega

| # | Peça | Conteúdo |
|---:|---|---|
| E1 | `Arquivo.pdf` | Nome completo de todos os integrantes, link do vídeo e **link do deploy** |
| E2 | `Projeto.zip` | Todos os arquivos do projeto |
| E3 | `Entrega.zip` | `Arquivo.pdf` + `Projeto.zip`; é este que sobe para o portal |
| E4 | Formato | Preferir `.zip`; os nomes dos arquivos são livres |
| E5 | Grupo | De 3 a 5 estudantes, cadastrados no grupo da atividade |

A estrutura mudou em relação à Sprint 3: o PDF sai de dentro do projeto e vai ao lado dele, num zip que embrulha os dois.

## Situação no portal em 02/12

- Entrega pendente; avaliação pendente; 6 dias e 13 horas restantes.
- Grupo 49, só com o Iago. O botão «Trazer grupo anterior» está disponível e não foi acionado.

## O que o enunciado deixa em aberto

- Critérios e pesos de avaliação.
- Se as interações da Sprint 3 contam como funcionalidade nova.
- Quanto de usabilidade é preciso «acrescentar»: o anexo lista princípios, não entregáveis.
