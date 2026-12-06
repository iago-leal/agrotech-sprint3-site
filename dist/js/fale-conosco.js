// Fale Conosco: confere os campos e mostra o erro embaixo de cada um, sem servidor.
// O HTML5 já barra campo vazio (required), e-mail sem "@" (type="email") e mensagem acima
// de 500 caracteres (maxlength). Este código acrescenta o que o HTML5 não confere:
// nome com sobrenome, cada parte com 2 letras ou mais, e o e-mail com ponto no domínio.
// Só usa recursos do curso: métodos de string, laços for, classList e eventos (sem expressão regular).

const LIMITE_MENSAGEM = 500;
const AVISO_PERTO_DO_LIMITE = 450;
const camposDoFormulario = ["nome", "email", "assunto", "mensagem"];

const formulario = document.querySelector("#formulario-contato");
const botaoEnviar = document.querySelector("#botao-enviar");
const campoMensagem = document.querySelector("#mensagem");
const contador = document.querySelector("#contador-mensagem");
const avisoLimite = document.querySelector("#aviso-limite");
const caixaEnviada = document.querySelector("#mensagem-enviada");
const textoEnviada = document.querySelector("#texto-enviada");

// ---------- Regras de cada campo ----------
// Cada função recebe o texto digitado e devolve a mensagem de erro,
// ou um texto vazio quando o valor está certo.

// Separa o nome em palavras, ignorando os espaços repetidos ("  João   Silva " vira ["João", "Silva"]).
function separarPalavras(texto) {
  const pedacos = texto.trim().split(" ");
  const palavras = [];

  for (let i = 0; i < pedacos.length; i++) {
    if (pedacos[i] !== "") {
      palavras.push(pedacos[i]);
    }
  }

  return palavras;
}

// Um caractere é letra quando muda ao passar para maiúscula ou minúscula.
// Assim "á", "ç" e "Ê" contam como letra, e "3", "@" e "-" não.
function ehLetra(caractere) {
  return caractere.toLowerCase() !== caractere.toUpperCase();
}

// Confere uma palavra do nome: só letras, hífen e apóstrofo, com ao menos 2 letras.
// "Ana-Clara" e "D'Ávila" passam; "J0ão" e "S" não.
function palavraValida(palavra) {
  let letras = 0;

  for (let i = 0; i < palavra.length; i++) {
    const caractere = palavra[i];

    if (ehLetra(caractere)) {
      letras++;
    } else if (caractere !== "-" && caractere !== "'" && caractere !== "’") {
      return false;
    }
  }

  return letras >= 2;
}

function validarNome(texto) {
  const palavras = separarPalavras(texto);

  if (palavras.length === 0) {
    return "Informe seu nome completo.";
  }

  if (palavras.length < 2) {
    return "Informe nome e sobrenome.";
  }

  for (let i = 0; i < palavras.length; i++) {
    if (!palavraValida(palavras[i])) {
      return "Nome e sobrenome devem ter ao menos 2 letras cada, sem números ou símbolos.";
    }
  }

  return "";
}

// E-mail no formato usuario@dominio.com: um único "@", texto antes dele,
// domínio com ponto, sem pedaço vazio entre os pontos e terminação com 2 letras ou mais.
function validarEmail(texto) {
  const email = texto.trim();
  const erroFormato = "Informe um e-mail válido (ex.: nome@dominio.com).";

  if (email === "") {
    return "Informe seu e-mail.";
  }

  if (email.includes(" ")) {
    return erroFormato;
  }

  const partes = email.split("@");
  if (partes.length !== 2 || partes[0] === "") {
    return erroFormato; // nenhum "@", mais de um, ou nada antes dele
  }

  const pedacosDominio = partes[1].split(".");
  if (pedacosDominio.length < 2) {
    return erroFormato; // "joao@site": domínio sem ponto
  }

  for (let i = 0; i < pedacosDominio.length; i++) {
    if (pedacosDominio[i] === "") {
      return erroFormato; // "joao@.com", "joao@site..com" ou "joao@site."
    }
  }

  const terminacao = pedacosDominio[pedacosDominio.length - 1];
  if (terminacao.length < 2) {
    return erroFormato; // "joao@site.c"
  }

  return "";
}

function validarAssunto(texto) {
  if (texto === "") {
    return "Escolha um assunto.";
  }
  return "";
}

function validarMensagem(texto) {
  if (texto.trim() === "") {
    return "Escreva sua mensagem.";
  }

  if (texto.length > LIMITE_MENSAGEM) {
    return "A mensagem pode ter no máximo " + LIMITE_MENSAGEM + " caracteres.";
  }

  return "";
}

// Escolhe a regra pelo id do campo.
function conferir(id, texto) {
  switch (id) {
    case "nome":
      return validarNome(texto);
    case "email":
      return validarEmail(texto);
    case "assunto":
      return validarAssunto(texto);
    default:
      return validarMensagem(texto);
  }
}

// ---------- Tela ----------

// Mostra o erro embaixo do campo e pinta a borda dele; com texto vazio, o erro some.
function mostrarErro(id, texto) {
  const campo = document.querySelector("#" + id);
  const aviso = document.querySelector("#erro-" + id);

  aviso.textContent = texto;

  if (texto === "") {
    aviso.classList.add("hidden");
    campo.classList.remove("border-terracota");
    campo.classList.add("border-terra");
  } else {
    aviso.classList.remove("hidden");
    campo.classList.remove("border-terra");
    campo.classList.add("border-terracota");
  }
}

// Confere um campo, mostra o resultado e diz se ele está certo.
function validarCampo(id) {
  const erro = conferir(id, document.querySelector("#" + id).value);
  mostrarErro(id, erro);
  return erro === "";
}

// Confere todos os campos de uma vez, para todos os erros aparecerem juntos.
function validarTudo() {
  let tudoCerto = true;

  for (let i = 0; i < camposDoFormulario.length; i++) {
    if (!validarCampo(camposDoFormulario[i])) {
      tudoCerto = false;
    }
  }

  return tudoCerto;
}

// Diz se o aviso do campo está aparecendo (o aviso escondido fica sem texto).
function temErro(id) {
  return document.querySelector("#erro-" + id).textContent !== "";
}

// Junta as palavras do nome com um espaço só entre elas.
function nomeLimpo(texto) {
  const palavras = separarPalavras(texto);
  let nome = "";

  for (let i = 0; i < palavras.length; i++) {
    if (i > 0) {
      nome = nome + " ";
    }
    nome = nome + palavras[i];
  }

  return nome;
}

// Contador ao vivo: muda para negrito e cor mais forte a partir de 450 caracteres.
// Em 500 (o maxlength não deixa passar disso), mostra o aviso ao lado do contador
// e deixa o fundo da caixa levemente avermelhado.
function atualizarContador() {
  const total = campoMensagem.value.length;
  contador.textContent = total + "/" + LIMITE_MENSAGEM + " caracteres";

  if (total >= AVISO_PERTO_DO_LIMITE) {
    contador.classList.remove("text-terra-suave");
    contador.classList.add("text-terra", "font-bold");
  } else {
    contador.classList.remove("text-terra", "font-bold");
    contador.classList.add("text-terra-suave");
  }

  if (total >= LIMITE_MENSAGEM) {
    avisoLimite.classList.remove("hidden");
    campoMensagem.classList.remove("bg-palha");
    campoMensagem.classList.add("bg-terracota-clara");
  } else {
    avisoLimite.classList.add("hidden");
    campoMensagem.classList.remove("bg-terracota-clara");
    campoMensagem.classList.add("bg-palha");
  }
}

// ---------- Eventos ----------

// Enquanto a pessoa corrige um campo que já mostrou erro, o aviso acompanha
// e some quando o valor fica certo. O select avisa pelo evento "change".
for (let i = 0; i < camposDoFormulario.length; i++) {
  const id = camposDoFormulario[i];
  let evento = "input";
  if (id === "assunto") {
    evento = "change";
  }

  document.querySelector("#" + id).addEventListener(evento, () => {
    if (temErro(id)) {
      validarCampo(id);
    }
  });
}

campoMensagem.addEventListener("input", atualizarContador);

// O clique no botão acontece antes de o navegador barrar o envio por campo vazio.
// Por isso os erros aparecem aqui, junto com o aviso do próprio HTML5.
botaoEnviar.addEventListener("click", () => {
  caixaEnviada.classList.add("hidden");
  validarTudo();
});

// O "submit" só chega quando o HTML5 aprova os campos. Ainda assim confere
// as regras que o HTML5 não conhece (sobrenome, ponto no domínio do e-mail).
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // o protótipo não tem servidor: a página não recarrega e nada sai do navegador

  if (!validarTudo()) {
    return;
  }

  const dados = {
    nome: nomeLimpo(document.querySelector("#nome").value),
    email: document.querySelector("#email").value.trim(),
    assunto: document.querySelector("#assunto").value,
    mensagem: campoMensagem.value.trim(),
  };
  console.log("Mensagem que seria enviada:", dados);

  const primeiroNome = separarPalavras(dados.nome)[0];
  textoEnviada.textContent = `Obrigado, ${primeiroNome}! Recebemos sua mensagem e vamos responder no e-mail informado. Como este site é um protótipo acadêmico, nenhum dado foi enviado de verdade.`;
  caixaEnviada.classList.remove("hidden");

  formulario.reset();
  atualizarContador();
});
