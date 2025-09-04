document.getElementById("formLogin").addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const mensagem = document.getElementById("mensagem");

  // Simulando validação simples
  const emailFake = "teste@mail.com";
  const senhaFake = "123456teste";

  if (email === emailFake && senha === senhaFake) {
    mensagem.textContent = "✅ Login bem-sucedido!";
    mensagem.style.color = "green";
  } else {
    mensagem.textContent = "❌ Falha no login. Verifique os dados.";
    mensagem.style.color = "red";
  }
});
