
// 📦 Elementos da página
const countdownElement = document.querySelector('.countdown');
const buttonstart = document.querySelector('.button-start');
const buttonpause = document.querySelector('.button-pause');
const buttonreset = document.querySelector('.button-reset');
const buttonLongPause = document.querySelector('.button-long-pause');
const ringProgress = document.querySelector('.ring-progress');
const tomatesElement = document.querySelector('.tomates');   // 🍅🍅⚪⚪
const cicloTexto = document.querySelector('.ciclo-texto');   // "faltam 12 focos..."
// 🔔 Caminho RELATIVO (a partir do index.html): funciona em qualquer computador e no GitHub Pages
const sound = new Audio('src/sound/190489__trip_sound__song_alarm.wav');
const btnAdd = document.querySelector('.btn-add');
const destino = document.querySelector('.destino');
const card = document.querySelector('.timer-card');

// ⏱️ Tempos de cada modo (nunca mudam → const)
const tempoFoco = 25 * 60;
const tempoPausa = 5 * 60;
const tempoPausaLonga = 15 * 60;
const focosAtePausaLonga = 4; // a cada 4 focos, ganha uma pausa longa

// 🧠 Estado: o que MUDA enquanto o programa roda → let
let modo = "foco";            // "foco", "pausa" ou "long-pause"
let tempoTotal = tempoFoco;   // o tempo do modo atual (o anel usa ele)
let countdown = tempoTotal;   // o tempo restante (o número que aparece na tela)
let countdownInterval = null; // referência para o setInterval (para poder parar depois)
let focosFeitos = 0;          // quantos focos já terminaram neste ciclo

// 🖱️ Botões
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

function startCountdown(){
  if (countdownInterval !== null) {
    console.log("O countdown já está em andamento.");
    return; // Se já estiver em andamento, não faz nada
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

// 🔄 Semáforo: decide qual é o próximo modo
//!reescrever

function trocarModo() {
  if (modo === "foco") {
    // Acabou um FOCO: conta mais um 🍅
    focosFeitos++;
    if (focosFeitos === focosAtePausaLonga) {
      // Já fez 4? Ganhou a pausa LONGA 🛋️
      modo = "long-pause";
      tempoTotal = tempoPausaLonga;
      countdownElement.textContent = "Pausa longa! 🛋️";
      atualizarAnelAzul();
    } else {
      // Ainda não? Pausa curta ☕
      modo = "pausa";
      tempoTotal = tempoPausa;
      countdownElement.textContent = "Pausa! ☕";
    }
    
  } else {
    // Acabou uma PAUSA (curta ou longa)
    
    // ⚠️ Pergunta ANTES de mudar o modo! Depois do modo = "foco", a resposta se perde
    if (modo === "long-pause") {
      focosFeitos = 0; // ciclo completo: zera os tomates
    }
    
    modo = "foco";
    tempoTotal = tempoFoco;
    countdownElement.textContent = "Foco! 📚";
  }

  countdown = tempoTotal;               // prepara o tempo do modo novo
  atualizarAnel(countdown, tempoTotal); // anel cheio de novo
  desenharCiclo();                      // atualiza os tomates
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

// 🍅 Desenha os tomates e o texto
// . Exemplo: focosFeitos = 2 → "🍅🍅⚪⚪"

function desenharCiclo() {
  const feitos = Math.min(focosFeitos, focosAtePausaLonga); // nunca passa de 4
  const faltam = focosAtePausaLonga - feitos;
  tomatesElement.textContent = "🍅".repeat(feitos) + "⚪".repeat(faltam);  
  
  if (modo === "long-pause") {
    cicloTexto.textContent = "Pausa longa! 🎉";
  } else if (faltam === 1) {
    cicloTexto.textContent = "falta 1 foco para a pausa longa";
  } else {
    cicloTexto.textContent = "faltam " + faltam + " focos para a pausa longa";
  }
}

// Quando a página abre: mostra o tempo, o anel cheio e os tomates
countdownElement.textContent = formatTime(countdown);
atualizarAnel(countdown, tempoTotal);
desenharCiclo();

// Botão de pausa longa: pula direto para ela, na hora
buttonLongPause.addEventListener('click', () => {
  pauseCountdown();                // desliga o relógio, se estiver rodando
  modo = "long-pause";
  tempoTotal = tempoPausaLonga;
  countdown = tempoTotal;
  countdownElement.textContent = formatTime(countdown);
  atualizarAnel(countdown, tempoTotal);
  atualizarAnelAzul();
  desenharCiclo();
  startCountdown();                // liga o relógio de novo, agora com 15 min
});

// 🌙 MODO ESCURO
const inputDarkmode = document.querySelector('.input-darkmode');

inputDarkmode.addEventListener('change', () => {
  document.body.classList.toggle('dark', inputDarkmode.checked);
});

// 🎨 Cores do anel
function atualizarAnelVerde(){
  ringProgress.style.stroke = "green";
}

function atualizarAnelVermelho(){
  ringProgress.style.stroke = "red";
}

function atualizarAnelAmarelo(){
  ringProgress.style.stroke = "yellow";
}

// Anel da pausa longa
function atualizarAnelAzul(){
  ringProgress.style.stroke = "blue";
}










