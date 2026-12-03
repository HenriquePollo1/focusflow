// 1. Variáveis do topo

const tempoFoco = 10;
const tempoPause = 5;
const tempoPausaLonga = 10;

let modo = "foco"; // "foco", "pausa" ou "pausa longa"
let tempoInicial = tempoFoco; // tempo inicial do modo atual, em segundos
let restante = tempoInicial;
const startBtn = document.querySelector(".button-start");
const display = document.querySelector(".countdown");
const anel = document.querySelector(".ring-progress");

// Som: o "aparelho de som" do navegador (Web Audio API).
// Começa vazio e só é ligado no clique, porque o navegador
// bloqueia sons antes de o usuário interagir com a página.
let audioCtx = null;

// Toca um bip curto. "atraso" é quantos segundos esperar antes de tocar.
function bip(atraso) {
  const oscilador = audioCtx.createOscillator(); // gera a onda sonora
  const volume = audioCtx.createGain();          // controla o volume

  oscilador.type = "sine";          // tipo de onda: "sine" é um som suave
  oscilador.frequency.value = 880;  // frequência em Hz: quanto maior, mais agudo

  // Liga os cabos: oscilador → volume → caixa de som
  oscilador.connect(volume);
  volume.connect(audioCtx.destination);

  const inicio = audioCtx.currentTime + atraso;
  volume.gain.setValueAtTime(0.3, inicio);                 // começa em 30% do volume
  volume.gain.exponentialRampToValueAtTime(0.001, inicio + 0.4); // vai sumindo

  oscilador.start(inicio);
  oscilador.stop(inicio + 0.4); // cada bip dura 0.4 segundo
}

// Alarme de fim: três bips seguidos
function tocarAlarme() {
  bip(0);
  bip(0.5);
  bip(1);
}

// Esvazia o anel: quanto menos tempo resta, maior o "offset"
function atualizarAnel() {
  const fracao = restante / tempoInicial; // 1 = cheio, 0 = vazio
  anel.style.strokeDashoffset = 100 - fracao * 100;
}

// 2. Quando clicar no botão
startBtn.addEventListener("click", () => {
  restante = tempoInicial;
  startBtn.disabled = true;

  // Liga o aparelho de som no primeiro clique (só uma vez)
  if (audioCtx === null) {
    audioCtx = new AudioContext();
  }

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
      startBtn.disabled = false;
      clearInterval(countdownInterval);
      tocarAlarme();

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

    atualizarAnel();

    restante = restante - 1;
  }, 1000);
});
