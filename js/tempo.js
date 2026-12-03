// 🧮 TEMPO
// Transforma segundos em texto de relógio.

// Exemplos: formatarTempo(65) → "1:05"   formatarTempo(1500) → "25:00"
function formatarTempo(totalSegundos) {
  const minutos = Math.floor(totalSegundos / 60); // quociente
  const segundos = totalSegundos % 60;            // resto

  let segundosArrumado = segundos;
  if (segundos < 10) {
    segundosArrumado = "0" + segundos;
  }

  return minutos + ":" + segundosArrumado;
}
