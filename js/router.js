import { homeTemplate } from "./templates/home.js";
import { projetosTemplate } from "./templates/projetos.js";
import { cadastroTemplate } from "./templates/cadastro.js";

export function router() {
  const app = document.getElementById("app");
  const hash = window.location.hash.replace("#", "");

  switch (hash) {
    case "projetos":
      app.innerHTML = projetosTemplate();
      break;
    case "cadastro":
      app.innerHTML = cadastroTemplate();
      break;
    default:
      app.innerHTML = homeTemplate();
  }
}
