// Ano automático no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Tema claro/escuro (lembra a escolha)
const botaoTema = document.getElementById("tema");
const raiz = document.documentElement;

function aplicarTema(tema) {
  if (tema === "claro") {
    raiz.setAttribute("data-tema", "claro");
    botaoTema.textContent = "☀️";
  } else {
    raiz.removeAttribute("data-tema");
    botaoTema.textContent = "🌙";
  }
}

let temaSalvo = null;
try { temaSalvo = localStorage.getItem("tema"); } catch (e) {}
aplicarTema(temaSalvo || "escuro");

botaoTema.addEventListener("click", () => {
  const novo = raiz.getAttribute("data-tema") === "claro" ? "escuro" : "claro";
  aplicarTema(novo);
  try { localStorage.setItem("tema", novo); } catch (e) {}
});

// Menu mobile
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  burger.setAttribute("aria-expanded", aberto);
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    burger.setAttribute("aria-expanded", "false");
  });
});

// Animação de entrada ao rolar a página
const elementos = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visivel");
        observador.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  elementos.forEach((el) => observador.observe(el));
} else {
  elementos.forEach((el) => el.classList.add("visivel"));
}
