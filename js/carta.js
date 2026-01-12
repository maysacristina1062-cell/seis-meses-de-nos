/* =========================
   CAMADA DE CORAÇÕES
========================= */
const heartsLayer = document.querySelector(".hearts-layer");

function criarCoracao() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 12 + Math.random() * 20 + "px";
  heart.style.animationDuration = 6 + Math.random() * 6 + "s";
  heart.style.opacity = Math.random();

  heartsLayer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 12000);
}

// cria corações continuamente
setInterval(criarCoracao, 500);


/* =========================
   PARTÍCULAS DOURADAS
========================= */
const goldLayer = document.querySelector(".gold-particles");

function criarParticulaDourada() {
  const p = document.createElement("div");
  p.className = "gold-particle";

  const size = Math.random() * 1.5 + 1;
  p.style.width = size + "px";
  p.style.height = size + "px";

  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = 10 + Math.random() * 10 + "s";
  p.style.animationDelay = Math.random() * 5 + "s";

  goldLayer.appendChild(p);

  setTimeout(() => {
    p.remove();
  }, 20000);
}

setInterval(criarParticulaDourada, 400);


/* =========================
   MÚSICA AMBIENTE
========================= */
const musica = new Audio("../musica2.mp3"); // ajuste o caminho se necessário
musica.loop = true;
musica.volume = 0.25;

let musicaIniciada = false;

function iniciarMusica() {
  if (!musicaIniciada) {
    musica.play().catch(() => {});
    musicaIniciada = true;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const finalButton = document.getElementById("finalButton");

  if (finalButton) {
    finalButton.addEventListener("click", () => {
      window.location.href = "final.html";
    });
  }
});
