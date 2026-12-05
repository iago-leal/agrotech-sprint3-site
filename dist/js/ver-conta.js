// Home: mostra ou esconde a conta completa da calagem
// (fórmula, exemplo e quadro de origem de cada número).
const botaoConta = document.getElementById("botao-conta");
const detalheConta = document.getElementById("detalhe-conta");
const textoBotaoConta = document.getElementById("texto-botao-conta");

botaoConta.addEventListener("click", () => {
  // toggle devolve true quando a classe foi colocada
  const escondido = detalheConta.classList.toggle("hidden");

  if (escondido) {
    textoBotaoConta.textContent = "Ver a conta completa";
    botaoConta.setAttribute("aria-expanded", "false");
  } else {
    textoBotaoConta.textContent = "Esconder a conta";
    botaoConta.setAttribute("aria-expanded", "true");
  }
});
