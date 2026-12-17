
const countdownElement = document.querySelector('.countdown');
const buttonStart = document.querySelector('.button-start');
const buttonPause = document.querySelector('.button-pause');
const buttonReset = document.querySelector('.button-reset');
const buttonLongPause = document.querySelector('.button-long-pause');
const buttonPlusPomodoro = document.querySelector('.btn-add');
const ringProgress = document.querySelector('.ring-progress');
const tomatesElement = document.querySelector('.tomates');
const inputDarkmode = document.querySelector('.input-darkmode');

const sound = new Audio('src/sound/190489__trip_sound__song_alarm.wav');

// Configurações
const TEMPO_FOCO = 25 * 60;
const TEMPO_PAUSA = 5 * 60;
const TEMPO_PAUSA_LONGA = 15 * 60;
const FOCOS_ATE_PAUSA_LONGA = 4;

const MODOS = {
  'foco': {
    tempo: TEMPO_FOCO,
    cor: 'green'
  },
  'pausa': {
    tempo: TEMPO_PAUSA,
    cor: 'orange'
  },
  'pausa-longa': {
    tempo: TEMPO_PAUSA_LONGA,
    cor: 'blue'
  }
};

// Estado do cronômetro
let modo = 'foco';
let tempoTotal = MODOS[modo].tempo;
let countdown = tempoTotal;
let countdownInterval = null;
let focosFeitos = 0;

// Iniciar cronômetro
function startCountdown() {
  if (countdownInterval !== null) return;

  pintarAnel(MODOS[modo].cor);

  countdownInterval = setInterval(tick, 1000);
}

// Contagem regressiva
function tick() {
  countdown = Math.max(0, countdown - 1);

  mostrarTempo();
  atualizarAnel();

  if (countdown === 0) {
    pararRelogio();
    tocarAlarme();
    trocarModo();
  }
}

// Pausar cronômetro
function pauseCountdown() {
  if (countdownInterval === null) return;

  pararRelogio();
  pintarAnel('yellow');
}

// Reiniciar cronômetro
function resetCountdown() {
  pararRelogio();

  countdown = tempoTotal;

  mostrarTempo();
  atualizarAnel();
  pintarAnel('red');
}

// Encerrar intervalo
function pararRelogio() {
  clearInterval(countdownInterval);
  countdownInterval = null;
}

// Alternar entre foco e pausa
function trocarModo() {
  if (modo === 'foco') {
    focosFeitos++;

    if (focosFeitos >= FOCOS_ATE_PAUSA_LONGA) {
      entrarNoModo('pausa-longa');
    } else {
      entrarNoModo('pausa');
    }
  } else {
    if (modo === 'pausa-longa') {
      focosFeitos = 0;
    }

    entrarNoModo('foco');
  }
}

// Configurar e iniciar novo modo
function entrarNoModo(novoModo) {
  pararRelogio();

  modo = novoModo;
  tempoTotal = MODOS[modo].tempo;
  countdown = tempoTotal;

  mostrarTempo();
  atualizarAnel();
  desenharCiclo();

  startCountdown();
}

// Reproduzir alarme
function tocarAlarme() {
  sound.currentTime = 0;

  sound.play().catch((erro) => {
    console.error('Erro ao reproduzir alarme:', erro);
  });
}

// Formatar minutos e segundos
function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Exibir tempo
function mostrarTempo() {
  countdownElement.textContent = formatTime(countdown);
}

// Atualizar progresso circular
function atualizarAnel() {
  const fracao = countdown / tempoTotal;

  ringProgress.style.strokeDashoffset = 100 - fracao * 100;
}

// Alterar cor do anel
function pintarAnel(cor) {
  ringProgress.style.stroke = cor;
}

// Atualizar tomates
function desenharCiclo() {
  const feitos = Math.min(focosFeitos, FOCOS_ATE_PAUSA_LONGA);
  const faltam = FOCOS_ATE_PAUSA_LONGA - feitos;
  tomatesElement.textContent =
    '🍅'.repeat(feitos) + '⚪'.repeat(faltam);
}

// Eventos dos botões
buttonStart.addEventListener('click', startCountdown);
buttonPause.addEventListener('click', pauseCountdown);
buttonReset.addEventListener('click', resetCountdown);
buttonLongPause.addEventListener('click', () => {
  entrarNoModo('pausa-longa');
});

// Dark mode
inputDarkmode.addEventListener('change', () => {
  document.body.classList.toggle('dark', inputDarkmode.checked);
});

// Inicialização
mostrarTempo();
atualizarAnel();
desenharCiclo();

buttonPlusPomodoro.addEventListener('click', () => {
  criarNovoTimer();

});



