const colores = ["#FF2865", "#FFD9E4", "#730021", "#FFD700"];
const simbolos = ["✦", "✧", "♥", "★"];
let ultimo = 0;

function crearChispa(x, y) {
  const ahora = Date.now();
  if (ahora - ultimo < 40) return; // limita cuántas chispas se crean
  ultimo = ahora;

  const chispa = document.createElement("span");
  chispa.className = "chispa";
  chispa.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
  chispa.style.left = x + "px";
  chispa.style.top = y + "px";
  chispa.style.color = colores[Math.floor(Math.random() * colores.length)];
  document.body.appendChild(chispa);

  setTimeout(() => chispa.remove(), 800);
}

document.addEventListener("mousemove", (e) => crearChispa(e.clientX, e.clientY));
document.addEventListener("touchmove", (e) => {
  const toque = e.touches[0];
  crearChispa(toque.clientX, toque.clientY);
});
