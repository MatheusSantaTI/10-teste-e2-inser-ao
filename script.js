function fazerLogin() {
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const msg = document.getElementById("mensagem");

  // Dados fake válidos
  const emailFake = "fakeuser@mail.tm";
  const senhaFake = "123456teste";

  if (email === emailFake && senha === senhaFake) {
    msg.textContent = "✅ Login simulado com sucesso!";
    msg.className = "mensagem sucesso";
  } else {
    msg.textContent = "❌ E-mail ou senha incorretos (use dados fake)";
    msg.className = "mensagem erro";
  }
}

// Trata o envio do formulário de login
document.getElementById("formLogin").addEventListener("submit", function(event) {
  event.preventDefault();
  fazerLogin();
});

// Trata o envio do formulário de tarefa (completando seu código)
document.getElementById("formTarefa").addEventListener("submit", function(event) {
  event.preventDefault();

  // Exemplo: capturar o valor da tarefa e exibir no console
  const tarefa = document.getElementById("tarefa").value.trim();

  if (tarefa) {
    console.log("📌 Tarefa adicionada:", tarefa);
    alert("Tarefa enviada: " + tarefa);
    document.getElementById("tarefa").value = "";
  } else {
    alert("Por favor, digite uma tarefa.");
  }
});
// Adiciona a tarefa à lista (completando seu código)
function adicionarTarefa(tarefa) {
  const lista = document.getElementById("caixaEntrada");                                                