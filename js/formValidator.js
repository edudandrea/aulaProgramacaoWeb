export function validarFormulario() {
  const form = document.getElementById("cadastroForm");
  const msg = document.getElementById("mensagem");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const telefone = form.telefone.value.trim();

    if (!nome || !email.includes("@") || telefone.length < 10) {
      msg.textContent = "⚠️ Preencha todos os campos corretamente.";
      msg.style.color = "red";
      return;
    }

    const usuario = { nome, email, telefone };
    localStorage.setItem("voluntario", JSON.stringify(usuario));

    msg.textContent = "✅ Cadastro realizado com sucesso!";
    msg.style.color = "green";
    form.reset();
  });
}

document.getElementById('toggle-contrast').addEventListener('click', () => {
  document.body.classList.toggle('high-contrast');
});
