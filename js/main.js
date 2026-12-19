
// Elementos ÚNICOS da página (barra de controles + dark mode)
const buttonStart = document.querySelector('.button-start');
const buttonPause = document.querySelector('.button-pause');
const buttonReset = document.querySelector('.button-reset');
const buttonLongPause = document.querySelector('.button-long-pause');
const buttonPlusPomodoro = document.querySelector('.btn-add');
const relogiosElement = document.querySelector('.relogios');
const inputDarkmode = document.querySelector('.input-darkmode');

const sound = new Audio('src/sound/190489__trip_sound__song_alarm.wav');

// Configurações (iguais para todos os relógios)
const TEMPO_FOCO = 25 * 60;
const TEMPO_PAUSA = 5 * 60;
const TEMPO_PAUSA_LONGA = 15 * 60;
const FOCOS_ATE_PAUSA_LONGA = 4;
const MAX_POMODOROS = 3;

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

// ─────────────────────────────────────────────────────────────
// FÁBRICA DE RELÓGIOS
// Cada vez que chamamos criarTimer(clockArea), nasce um relógio novo
// com as SUAS PRÓPRIAS variáveis. As funções de dentro "lembram"
// dessas variáveis (isso se chama closure).
// ─────────────────────────────────────────────────────────────
function criarTimer(clockArea) {
  // Elementos DESTE relógio: busca dentro do clockArea, não no document
  const countdownElement = clockArea.querySelector('.countdown');
  const ringProgress = clockArea.querySelector('.ring-progress');
  const tomatesElement = clockArea.querySelector('.tomates');

  // Estado DESTE relógio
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

  // Reiniciar cronômetro (volta ao tempo original do modo, sem os minutos extras)
  function resetCountdown() {
    pararRelogio();

    tempoTotal = MODOS[modo].tempo;
    countdown = tempoTotal;

    mostrarTempo();
    atualizarAnel();
    pintarAnel('red');
  }

  // Somar minutos ao tempo que falta
  function adicionarMinutos(minutos) {
    const segundos = minutos * 60;

    countdown += segundos;
    tempoTotal += segundos; // o "total" cresce junto, senão o anel passaria de 100%

    mostrarTempo();
    atualizarAnel();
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

  // Inicialização deste relógio
  // (a cópia pode vir com a cor e o tempo do original: limpamos tudo)
  ringProgress.style.stroke = '';
  mostrarTempo();
  atualizarAnel();
  desenharCiclo();

  // O que este relógio "oferece" para quem está fora dele
  return {
    start: startCountdown,
    pause: pauseCountdown,
    reset: resetCountdown,
    pausaLonga: () => entrarNoModo('pausa-longa'),
    parar: pararRelogio,
    adicionarMinutos: adicionarMinutos
  };
}

// ─────────────────────────────────────────────────────────────
// Funções que não dependem de um relógio específico
// ─────────────────────────────────────────────────────────────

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

// ─────────────────────────────────────────────────────────────
// SELEÇÃO: qual relógio os botões controlam
// ─────────────────────────────────────────────────────────────
let timerSelecionado = null;

// "Agenda" que liga cada clockArea (HTML) ao seu timer (JS)
const timersPorArea = new Map();

function selecionar(clockArea, timer) {
  // tira a marca de todos...
  document.querySelectorAll('.clock-area').forEach((area) => {
    area.classList.remove('selecionado');
  });

  // ...e coloca só neste
  clockArea.classList.add('selecionado');
  timerSelecionado = timer;
}

// Liga um clockArea a um relógio novo e deixa ele clicável
function prepararRelogio(clockArea) {
  const timer = criarTimer(clockArea);
  timersPorArea.set(clockArea, timer);

  clockArea.addEventListener('click', () => {
    selecionar(clockArea, timer);
  });

  clockArea.querySelector('.btn-close').addEventListener('click', (evento) => {
    evento.stopPropagation(); // não deixa o clique "subir" e selecionar o relógio que vai sumir
    removerRelogio(clockArea);
  });

  selecionar(clockArea, timer); // o relógio novo já começa selecionado
}

// Botão ✖: remove um relógio (sempre sobra pelo menos um)
function removerRelogio(clockArea) {
  if (timersPorArea.size <= 1) return;

  const timer = timersPorArea.get(clockArea);
  timer.parar();                  // IMPORTANTE: para o setInterval, senão ele continua contando escondido
  timersPorArea.delete(clockArea);
  clockArea.remove();             // tira o HTML da tela

  // Se removemos o selecionado, seleciona o primeiro que sobrou
  if (timerSelecionado === timer) {
    const [primeiraArea, primeiroTimer] = timersPorArea.entries().next().value;
    selecionar(primeiraArea, primeiroTimer);
  }

  buttonPlusPomodoro.disabled = false; // abriu vaga: o + volta a funcionar
}

// Botão +: cria um relógio novo (no máximo 3)
function criarNovoTimer() {
  if (relogiosElement.querySelectorAll('.clock-area').length >= MAX_POMODOROS) return;

  const relogioOriginal = document.querySelector('.clock-area');
  const novoRelogio = relogioOriginal.cloneNode(true); // copia só o HTML (sem eventos, sem estado)

  relogiosElement.appendChild(novoRelogio);
  prepararRelogio(novoRelogio); // dá "vida" à cópia

  if (relogiosElement.querySelectorAll('.clock-area').length >= MAX_POMODOROS) {
    buttonPlusPomodoro.disabled = true;
  }
}

// ─────────────────────────────────────────────────────────────
// Eventos da barra única: agem no relógio selecionado
// ─────────────────────────────────────────────────────────────
buttonStart.addEventListener('click', () => timerSelecionado.start());
buttonPause.addEventListener('click', () => timerSelecionado.pause());
buttonReset.addEventListener('click', () => timerSelecionado.reset());
buttonLongPause.addEventListener('click', () => timerSelecionado.pausaLonga());
buttonPlusPomodoro.addEventListener('click', criarNovoTimer);

// Menu de minutos: um único código para os 3 botões
document.querySelectorAll('.btn-minutos').forEach((botao) => {
  botao.addEventListener('click', () => {
    const minutos = Number(botao.dataset.minutos); // lê o data-minutos="5" do HTML
    timerSelecionado.adicionarMinutos(minutos);
  });
});

// Dark mode (lembrado no localStorage)
function aplicarTema(escuro) {
  document.body.classList.toggle('dark', escuro);
  inputDarkmode.checked = escuro; // o interruptor acompanha o tema
}

// Ao abrir a página: lê o que foi salvo da última vez
// (o localStorage só guarda texto, por isso comparamos com 'true')
aplicarTema(localStorage.getItem('darkmode') === 'true');

// Ao clicar no interruptor: aplica e salva
inputDarkmode.addEventListener('change', () => {
  aplicarTema(inputDarkmode.checked);
  localStorage.setItem('darkmode', inputDarkmode.checked);
});

// Inicialização: o relógio que já está no HTML
prepararRelogio(document.querySelector('.clock-area'));
