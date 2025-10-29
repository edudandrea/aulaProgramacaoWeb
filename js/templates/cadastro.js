import { validarFormulario } from "../formValidator.js";

export function cadastroTemplate() {
  setTimeout(() => validarFormulario(), 0);
  return `
    <section class="container">
      <h2>Cadastro de Voluntário</h2>
      <form id="cadastroForm">
        <label>Nome:</label>
        <input type="text" id="nome" placeholder="Seu nome" required>

        <label>Email:</label>
        <input type="email" id="email" placeholder="seuemail@exemplo.com" required>

        <label>Telefone:</label>
        <input type="text" id="telefone" placeholder="(00) 00000-0000" required>

        <button type="submit" class="btn">Enviar</button>
      </form>
      <p id="mensagem"></p>
    </section>
  `;
}
