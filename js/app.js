import { router } from "./router.js";

document.getElementById("year").textContent = new Date().getFullYear();

// Inicializa o roteador
window.addEventListener("hashchange", router);
window.addEventListener("load", router);
