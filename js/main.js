// 🍅 MAIN
// O "chefe": guarda o estado do timer e usa as funções dos outros arquivos.
// Precisa ser carregado POR ÚLTIMO no index.html.

// 1. Tempos de cada modo, em segundos (teste: 10 e 5. De verdade: 1500 e 300)
const tempoFoco = 10;
const tempoPause = 5;
const tempoPausaLonga = 10;

// 2. Estado do timer: o que muda enquanto o programa roda
let modo = "foco";            // "foco", "pausa" ou "pausa longa"
let tempoInicial = tempoFoco; // tempo inicial do modo atual
let restante = tempoInicial;

// 3. Elementos da página
const startBtn = document.querySelector(".button-start");
const display = document.querySelector(".countdown");

// 4. Quando clicar no botão
startBtn.addEventListener("click", () => {
  restante = tempoInicial;
  startBtn.disabled = true;
  ligarSom(); // 🔔 som.js

  // A cada segundo
  const countdownInterval = setInterval(() => {
    if (restante > 0) {
      display.textContent = formatarTempo(restante); // 🧮 tempo.js
    } else {
      // Quando o tempo acaba
      startBtn.disabled = false;
      clearInterval(countdownInterval);
      tocarAlarme(); // 🔔 som.js

      // Troca de modo: acabou a aula, vai pro recreio (e vice-versa)
      if (modo === "foco") {
        modo = "pausa";
        tempoInicial = tempoPause;
        display.textContent = "Pausa!";
      } else {
        modo = "foco";
        tempoInicial = tempoFoco;
        display.textContent = "Foco!";
      }
    }

    atualizarAnel(restante, tempoInicial); // 🔵 anel.js

    restante = restante - 1;
  }, 1000);
});
