const countdownElement = document.querySelector('.countdown');
const buttonstart = document.querySelector('.button-start');
const buttonpause = document.querySelector('.button-pause');
const buttonreset = document.querySelector('.button-reset');
const ringProgress = document.querySelector('.ring-progress'); // o círculo que esvazia

const tempoTotal = 25 * 60;   // 🎯 o tempo mora num lugar só (DRY!)

let countdown = tempoTotal;
let countdownInterval = null;

buttonstart.addEventListener('click', () => {
  startCountdown();
});

buttonpause.addEventListener('click', () => {
  pauseCountdown();
});
buttonreset.addEventListener('click', () => {
  resetCountdown();
});

function startCountdown(){
  if (countdownInterval !== null) {
    return;
  }

  // O número atual JÁ está na tela. Então, a cada segundo:
  countdownInterval = setInterval(() => {
    countdown--;                                          // 1º diminui
    countdownElement.textContent = formatTime(countdown); // 2º mostra o número
    atualizarAnel(countdown, tempoTotal);                 //    e o anel

    // 3º chegou no zero? Para tudo
    if (countdown <= 0) {
      countdownElement.textContent = 'Tempo esgotado!';
      clearInterval(countdownInterval);
      countdownInterval = null;
      countdown = tempoTotal;
    }

  }, 1000);
}

function pauseCountdown() {
  clearInterval(countdownInterval);
  countdownInterval = null;
}

function resetCountdown(){
  clearInterval(countdownInterval);
  countdownInterval = null;
  countdown = tempoTotal;
  countdownElement.textContent = formatTime(countdown);
  atualizarAnel(countdown, tempoTotal); // anel cheio de novo
}

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// 🔵 Desenha o anel. Exemplo: atualizarAnel(30, 60) → metade do anel
function atualizarAnel(restante, total) {
  const fracao = restante / total;                     // 1 = cheio, 0 = vazio
  ringProgress.style.strokeDashoffset = 100 - fracao * 100;
}

// Quando a página abre: mostra o tempo e o anel cheio
countdownElement.textContent = formatTime(countdown);
atualizarAnel(countdown, tempoTotal);

// 🌙 MODO ESCURO
const inputDarkmode = document.querySelector('.input-darkmode');

inputDarkmode.addEventListener('change', () => {
  document.body.classList.toggle('dark', inputDarkmode.checked);
});
