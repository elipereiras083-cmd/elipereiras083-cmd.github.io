const coloresEl = ["#2E93FF", "#5FA8FF", "#C7E2FF", "#004FA3"];
const simbolosEl = ["✦", "✧", "◆", "✶"];
let ultimoEl = 0;

function crearChispaEl(x, y) {
  const ahora = Date.now();
  if (ahora - ultimoEl < 40) return;
  ultimoEl = ahora;

  const chispa = document.createElement("span");
  chispa.className = "chispa chispa-el";
  chispa.textContent = simbolosEl[Math.floor(Math.random() * simbolosEl.length)];
  chispa.style.left = x + "px";
  chispa.style.top = y + "px";
  chispa.style.color = coloresEl[Math.floor(Math.random() * coloresEl.length)];
  document.body.appendChild(chispa);

  setTimeout(() => chispa.remove(), 800);
}

document.addEventListener("mousemove", (e) => crearChispaEl(e.clientX, e.clientY));
document.addEventListener("touchmove", (e) => {
  const toque = e.touches[0];
  crearChispaEl(toque.clientX, toque.clientY);
});
