// 1. Pegar os elementos do HTML
const botao = document.querySelector(".button-start");
const display = document.querySelector(".countdown");

// 2. Estado do timer
const TEMPO_INICIAL = 25 * 60; // 25 minutos, em segundos
let restante = TEMPO_INICIAL;
let intervalo = null;

// 3. Transforma 1500 em "25:00", 65 em "01:05"
function formatar(totalSegundos) {
  const minutos = Math.floor(totalSegundos / 60);
  const segundos = totalSegundos % 60;
  const mm = String(minutos).padStart(2, "0");
  const ss = String(segundos).padStart(2, "0");
  return mm + ":" + ss;
}

// 4. Atualiza a tela
function mostrar() {
  display.textContent = formatar(restante);
}

// 5. Roda a cada 1 segundo
function tick() {
  restante--;
  mostrar();
  if (restante <= 0) {
    clearInterval(intervalo);
    intervalo = null;
    botao.disabled = false;
    restante = TEMPO_INICIAL;
  }
}

// 6. Clique no botão inicia o timer
botao.addEventListener("click", function () { 
  botao.disabled = true;
  intervalo = setInterval(tick, 1000);
});

mostrar(); // mostra "25:00" logo que a página abre
