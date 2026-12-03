// 🔔 SOM
// Tudo sobre o alarme. Usa a Web Audio API, que já vem no navegador.

// O "aparelho de som". Começa desligado (null) e só é ligado no clique,
// porque o navegador bloqueia sons antes de o usuário interagir com a página.
let audioCtx = null;

// Liga o aparelho de som (só na primeira vez que for chamada)
function ligarSom() {
  if (audioCtx === null) {
    audioCtx = new AudioContext();
  }
}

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
  volume.gain.setValueAtTime(0.3, inicio);                       // começa em 30% do volume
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
