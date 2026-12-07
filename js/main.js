const countdownElement = document.querySelector('.countdown');
const buttonstart = document.querySelector('.button-start');
const buttonpause = document.querySelector('.button-pause');
const buttonreset = document.querySelector('.button-reset');
const ringProgress = document.querySelector('.ring-progress'); 
const sound = new Audio('/home/henrique/Documentos/programação-projetos/focusflow/src/sound/190489__trip_sound__song_alarm.wav');
const progressBar = document.querySelector('.progress-bar');
const progressFill = document.querySelector('.progress-fill');

const buttonLongPause = document.querySelector('.button-long-pause');

// ⏱️ Tempos de cada modo (nunca mudam → const)
const tempoFoco = 25 * 60;
const tempoPausa = 5 * 60;

// 🧠 Estado: o que MUDA enquanto o programa roda → let
let modo = "foco";          // "foco" ou "pausa"
let tempoTotal = tempoFoco; // o tempo do modo atual (o anel usa ele)
let countdown = tempoTotal;
let countdownInterval = null;

buttonstart.addEventListener('click', () => {
  startCountdown();
  atualizarAnelVerde();
});

buttonpause.addEventListener('click', () => {
  pauseCountdown();
  atualizarAnelAmarelo();
});
buttonreset.addEventListener('click', () => {
  resetCountdown();
  atualizarAnelVermelho();
});
buttonLongPause.addEventListener('click', () => {
  modo = "long-pause";
  tempoTotal = 15 * 60; // 15 minutos
  countdown = tempoTotal;
  countdownElement.textContent = " Long pAse! ";
  atualizarAnelAzul();
  startCountdown();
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
    // 3º chegou no zero? Para tudo e troca de modo
    if (countdown <= 0) {
      clearInterval(countdownInterval);
      countdownInterval = null;
      trocarModo();
      sound.play();
    }

  }, 1000);
}

// 🔄 Semáforo: acabou o foco, vira pausa. Acabou a pausa, vira foco.
function trocarModo() {
  if (modo === "foco") {
    modo = "pausa";
    tempoTotal = tempoPausa;
    countdownElement.textContent = "Pausa! ☕";
    console.log("Pausa! ☕");
  } else {
    modo = "foco";
    tempoTotal = tempoFoco;
    countdownElement.textContent = "Foco! 📚";
  }

  countdown = tempoTotal;               // prepara o tempo do modo novo
  atualizarAnel(countdown, tempoTotal); // anel cheio de novo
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
  countdownProgress();
}

// Quando a página abre: mostra o tempo e o anel cheio
countdownElement.textContent = formatTime(countdown);
atualizarAnel(countdown, tempoTotal);

// 🌙 MODO ESCURO
const inputDarkmode = document.querySelector('.input-darkmode');

  inputDarkmode.addEventListener('change', () => {
  document.body.classList.toggle('dark', inputDarkmode.checked);
});

function atualizarAnelVerde(){
  //criar a lógica para atualizar o anel verde
  ringProgress.style.stroke = "green";
}

function atualizarAnelVermelho(){
  //criar a lógica para atualizar o anel vermelho
  ringProgress.style.stroke = "red";
}

function atualizarAnelAmarelo(){
  //criar a lógica para atualizar o anel amarelo
  ringProgress.style.stroke = "yellow";
}
//Anel do long break
function atualizarAnelAzul(){
  //criar a lógica para atualizar o anel azul
  ringProgress.style.stroke = "blue";
}


  

