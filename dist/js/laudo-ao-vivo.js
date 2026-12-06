// Enviar laudo: responde enquanto a pessoa digita, sem precisar enviar o formulário.
// 1. A V% atual e a CTC ganham uma leitura de baixa, média ou alta, com cor e explicação.
// 2. A dose de calcário aparece embaixo do formulário e muda a cada número digitado.
// Faixas da V%: IAC, Boletim 100 (até 50 baixa; até 70 média; acima, alta).
// Faixas da CTC a pH 7: CFSEMG, 5ª Aproximação, 1999 (até 4,30 baixa; até 8,60 média; acima, alta).
// Conta da calagem, a mesma da Recomendação: NC (t/ha) = (V2 - V1) x CTC / PRNT

// Escreve o número no padrão brasileiro, com vírgula e o número certo de casas.
// Arredonda com Math.round: 2.1666 com 2 casas vira "2,17"; 40 com 1 casa vira "40,0".
function formatar(numero, casas) {
  const fator = Math.pow(10, casas);
  const arredondado = Math.round(numero * fator) / fator;
  // Juntar o número a um texto vazio o transforma em texto, para separar pela vírgula
  const partes = (arredondado + "").split(".");

  if (casas === 0) {
    return partes[0];
  }

  let decimais = "";
  if (partes.length > 1) {
    decimais = partes[1];
  }
  while (decimais.length < casas) {
    decimais = decimais + "0";
  }

  return partes[0] + "," + decimais;
}

// Diz se o campo está vazio. O campo numérico também fica vazio com algo que não é número.
function vazio(id) {
  return document.querySelector("#" + id).value === "";
}

// Lê o campo como número.
function lerCampo(id) {
  return Number(document.querySelector("#" + id).value);
}

// Mostra o aviso embaixo do campo, com a cor da faixa.
// faixa: "baixa", "media" ou "alta"; com faixa vazia, o aviso some.
function mostrarSelo(id, faixa, texto) {
  const selo = document.querySelector("#selo-" + id);

  // Tira as cores anteriores antes de pôr a nova
  selo.classList.remove("bg-trigo", "border-trigo", "bg-areia", "border-terra", "bg-palha", "border-folha");

  if (faixa === "") {
    selo.classList.add("hidden");
    selo.textContent = "";
    return;
  }

  if (faixa === "baixa") {
    selo.classList.add("bg-trigo", "border-trigo");
  } else if (faixa === "media") {
    selo.classList.add("bg-areia", "border-terra");
  } else {
    selo.classList.add("bg-palha", "border-folha");
  }

  selo.textContent = texto;
  selo.classList.remove("hidden");
}

// V% atual: quanto da capacidade do solo está ocupada por nutrientes, e não por acidez.
function classificarV1() {
  const v1 = lerCampo("v1");

  if (vazio("v1") || v1 < 0 || v1 > 100) {
    mostrarSelo("v1", "", "");
  } else if (v1 <= 50) {
    mostrarSelo("v1", "baixa", "Baixa: o solo está ácido e a lavoura aproveita mal o adubo. É o caso em que a calagem mais ajuda.");
  } else if (v1 <= 70) {
    mostrarSelo("v1", "media", "Média: o solo está razoável. A conta mostra se a meta da cultura ainda pede calcário.");
  } else {
    mostrarSelo("v1", "alta", "Alta: o solo já está bem corrigido e pode nem precisar de calcário.");
  }
}

// CTC: quanto de nutriente o solo consegue segurar. Ela multiplica a conta.
function classificarCtc() {
  const ctc = lerCampo("ctc");

  if (vazio("ctc") || ctc <= 0) {
    mostrarSelo("ctc", "", "");
  } else if (ctc <= 4.3) {
    mostrarSelo("ctc", "baixa", "Baixa: solo que segura poucos nutrientes, comum em terra arenosa. A dose tende a sair menor.");
  } else if (ctc <= 8.6) {
    mostrarSelo("ctc", "media", "Média: o solo segura nutrientes de forma razoável.");
  } else {
    mostrarSelo("ctc", "alta", "Alta: o solo segura bem os nutrientes, comum em terra argilosa. A dose tende a sair maior.");
  }
}

// Dose estimada: aparece quando os quatro números da conta estão preenchidos.
function calcularDose() {
  const v1 = lerCampo("v1");
  const v2 = lerCampo("v2");
  const ctc = lerCampo("ctc");
  const prnt = lerCampo("prnt");
  const area = lerCampo("area");

  const valor = document.querySelector("#previa-valor");
  const total = document.querySelector("#previa-total");

  if (vazio("v1") || vazio("v2") || vazio("ctc") || vazio("prnt") || prnt <= 0) {
    valor.textContent = "Preencha V% atual, V% desejada, CTC e PRNT para ver a dose.";
    valor.classList.add("text-terra-suave");
    valor.classList.remove("text-3xl", "font-extrabold", "font-titulo");
    total.textContent = "";
    return;
  }

  let dose = ((v2 - v1) * ctc) / prnt;

  // V% atual igual ou acima da meta: o solo não pede calcário, e a dose é zero.
  if (dose < 0) {
    dose = 0;
  }

  valor.textContent = formatar(dose, 2) + " t/ha";
  valor.classList.remove("text-terra-suave");
  valor.classList.add("text-3xl", "font-extrabold", "font-titulo");

  let linha = "(" + formatar(v2, 0) + " − " + formatar(v1, 0) + ") × " + formatar(ctc, 1) + " ÷ " + formatar(prnt, 0);
  if (!vazio("area") && area > 0) {
    linha = linha + " · " + formatar(dose * area, 1) + " t no talhão";
  }
  total.textContent = linha;
}

// Roda as três partes de uma vez.
function atualizar() {
  classificarV1();
  classificarCtc();
  calcularDose();
}

// O evento "input" dispara a cada caractere digitado ou apagado no campo.
const camposDoLaudo = ["v1", "v2", "ctc", "prnt", "area"];

for (let i = 0; i < camposDoLaudo.length; i++) {
  document.querySelector("#" + camposDoLaudo[i]).addEventListener("input", atualizar);
}
