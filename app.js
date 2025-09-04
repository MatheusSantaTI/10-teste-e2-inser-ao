document.getElementById("formLogin").addEventListener("submit", function(event) {
  event.preventDefault();

  const emailDigitado = document.getElementById("email").value.trim();
  const senhaDigitada = document.getElementById("senha").value.trim();
  const mensagem = document.getElementById("mensagem");

  // Dados simulados (fake) para teste
  const emailValido = "fakeuser@mail.com";
  const senhaValida = "123456teste";

  // Validação simples
  if (emailDigitado === emailValido && senhaDigitada === senhaValida) {
    mensagem.textContent = "✅ Login realizado com sucesso!";
    mensagem.style.color = "green";
  } else {
    mensagem.textContent = "❌ E-mail ou senha incorretos.";
    mensagem.style.color = "red";
  }
});
    