
const music = document.getElementById("music");
const startScreen = document.getElementById("startScreen");
const phraseEl = document.getElementById("phrase");
const photos = document.querySelectorAll("#photos img");
const nextButton = document.getElementById("nextButton");

const phrases = [
  "N'tamou Nha Mor ❤️",
  "Meu lar é você 🏡❤️",
  "Nha pôr di Sol ☀️✨",
  "Tudo em você me acalma 💫",
  "Te escolho nessa e em todas as possíveis vidas ♾️❤️",
  "Feliz nosso para sempre 💍❤️",
  "Você é meu lugar seguro 🤍",
  "Nha moss 💕",
  "Meu sorriso é você 😊❤️",
  "Ao infinito e além, com você 🚀✨",
  "Assim como Van Gogh amou as estrelas ✨⭐",
  "Eu amo você ❤️",
  "Meu girassol mais belo 🌻☀️",
  "Sempre juntos, meu amor 🤝❤️",
  "Você é o fim da minha busca 🧭❤️",
  "Seus olhos são minha arte favorita 👀🎨",
  "Sua voz é meu som favorito 🎶❤️",
  "Meu sonho não estaria completo sem vc❤️",
  "Te quero qnd está e qnd não está💕",
  "Seu ronquinho me acalma de uma maneira única 😴❤️",
  "Toda a poesia do mundo não te definiria ✍️✨",
  "Mesmo nos dias nublados, você sempre será meu Sol ☀️❤️",
  "Meu coração escolheu você ❤️✨",
  "Com você, tudo faz sentido 💞",
  "Você é minha paz em forma de amor 🕊️❤️"
];

// FLASH
const flash = document.createElement("div");
flash.className = "flash";
document.body.appendChild(flash);

// BOTÃO + MÚSICA
document.getElementById("startButton").onclick = () => {
  startScreen.style.opacity = 0;
  setTimeout(() => startScreen.remove(), 1200);

  music.volume = 0;
  music.play().catch(() => console.log("Interação necessária"));

  let v = 0;
  const fade = setInterval(() => {
    v += 0.015;
    music.volume = Math.min(v, 1);
    if (v >= 1) clearInterval(fade);
  }, 250);
};

// FRASES
let phraseIndex = 0;
function showPhrase() {
  phraseEl.textContent = phrases[phraseIndex];
  phraseIndex = (phraseIndex + 1) % phrases.length;

  const side = Math.random() > 0.5 ? 1 : -1;
  const offsetX = 300; // distância lateral fixa
  const offsetY = Math.random() * 60 - 30;

  phraseEl.style.left = `calc(50% + ${side * offsetX}px)`;
  phraseEl.style.top = `50%`;
  phraseEl.style.transform = "translateY(0)";
  phraseEl.style.opacity = 1;
  phraseEl.style.textAlign = "left";

  // esquerda → ancora pela direita
  phraseEl.style.transform = "translateX(-65%)";
  setTimeout(() => {
    phraseEl.style.opacity = 0;
  }, 5000);
}

// FOTOS
let photoIndex = 0;
setInterval(() => {
  if (photoIndex < photos.length) {
    photos[photoIndex].style.opacity = 1;
    photoIndex++;
  }
}, 4000);

// CANVAS DO CORAÇÃO
const canvas = document.getElementById("heart");
const ctx = canvas.getContext("2d");
canvas.width = 440;
canvas.height = 440;

let t = 0;
let lastBeat = 0;
let particles = [];

function createHeartParticle() {
  return {
    x: canvas.width / 2,
    y: canvas.height / 2 - 30,
    scale: Math.random() * 0.5 + 0.3,
    speedY: Math.random() * -2 - 0.5,
    speedX: Math.random() * 2 - 1,
    alpha: 1,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.1
  };
}

function drawSmallHeart(x, y, s, a, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(r);
  ctx.scale(s, s);
  ctx.globalAlpha = a;

  ctx.beginPath();
  ctx.moveTo(0, -5);
  ctx.bezierCurveTo(-5, -10, -12, 0, 0, 10);
  ctx.bezierCurveTo(12, 0, 5, -10, 0, -5);
  ctx.closePath();
  ctx.fillStyle = "#ff5c5c";
  ctx.fill();
  ctx.restore();
}

  function drawHeart(scale) {
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2 - 30);
    ctx.scale(scale * 2.1, scale * 2.1);

    ctx.beginPath();
    ctx.moveTo(0, -40);
    ctx.bezierCurveTo(-60, -120, -160, -10, 0, 100);
    ctx.bezierCurveTo(160, -10, 60, -120, 0, -40);
    ctx.closePath();

    ctx.fillStyle = "#8b0000";
    ctx.fill();

    const glow = Math.abs(Math.sin(t * 2));
    ctx.shadowColor = `rgba(255,80,80,${glow * 0.6})`;
    ctx.shadowBlur = 20 * glow;

    ctx.restore();
  }

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  t += 0.025;

  const beat = Math.abs(Math.sin(t));
  const scale = 1 + beat * 0.08;

  if (beat > 0.98 && t - lastBeat > 2) {
    lastBeat = t;
    flash.style.opacity = 1;
    setTimeout(() => flash.style.opacity = 0, 350);
    showPhrase();

    for (let i = 0; i < 60; i++) {
      particles.push(createHeartParticle());
    }
  }

  drawHeart(scale);

  particles.forEach((p, i) => {
    drawSmallHeart(p.x, p.y, p.scale, p.alpha, p.rotation);
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotSpeed;
    p.alpha -= 0.015;
    if (p.alpha <= 0) particles.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

animate();

// BOTÃO DE IR PARA O FINAL
music.addEventListener("ended", () => {
  nextButton.classList.add("show");
});

setTimeout(() => {
  nextButton.classList.add("show");
}, 25000);

nextButton.addEventListener("click", () => {
  window.location.href = "carta.html";
});