// 🔵 ANEL
// O círculo em volta do número, que esvazia conforme o tempo passa.

const anel = document.querySelector(".ring-progress");

// Recebe quanto falta e quanto era no começo, e desenha o anel.
// Exemplo: atualizarAnel(30, 60) → metade do anel
function atualizarAnel(restante, total) {
  const fracao = restante / total; // 1 = cheio, 0 = vazio
  anel.style.strokeDashoffset = 100 - fracao * 100;
}
