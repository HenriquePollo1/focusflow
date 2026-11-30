// 1. Variáveis do topo
const tempoInicial = 65; // para testar. Pomodoro de verdade: 1500
let restante = tempoInicial;
const startBtn = document.querySelector(".button-start");
const display = document.querySelector(".countdown");
const anel = document.querySelector(".ring-progress");

// Esvazia o anel: quanto menos tempo resta, maior o "offset"
function atualizarAnel() {
  const fracao = restante / tempoInicial; // 1 = cheio, 0 = vazio
  anel.style.strokeDashoffset = 100 - fracao * 100;
}

// 2. Quando clicar no botão
startBtn.addEventListener("click", () => {
  restante = tempoInicial;
  startBtn.disabled = true;

  // 3. A cada segundo
  const countdownInterval = setInterval(() => {
    if (restante > 0) {
      const minutos = Math.floor(restante / 60);
      const segundos = restante % 60;

      let segundosArrumado = segundos;
      if (segundos < 10) {
        segundosArrumado = "0" + segundos;
      }

      display.textContent = minutos + ":" + segundosArrumado;
    } else {
      // 4. Quando o tempo acaba
      display.textContent = "Fim!";
      startBtn.disabled = false;
      clearInterval(countdownInterval);
    }

    atualizarAnel();

    restante = restante - 1;
  }, 1000);
});
