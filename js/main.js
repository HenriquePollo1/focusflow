const countdownElement = document.querySelector('.countdown');
const buttonstart = document.querySelector('.button-start');
const buttonpause = document.querySelector('.button-pause');
const buttonreset = document.querySelector('.button-reset');

let countdown = 25 * 60;      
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

  countdownInterval = setInterval(() => {
    if (countdown <= 0) {
      countdownElement.textContent = 'Tempo esgotado!';
      clearInterval(countdownInterval); 
      countdownInterval = null;         
      countdown = 25 * 60;              
      return;
    }

    countdownElement.textContent = formatTime(countdown); // 1º mostra
    countdown--;                                          // 2º diminui

  }, 1000);
}

function pauseCountdown() {
  clearInterval(countdownInterval); 
  countdownInterval = null;         
}

function resetCountdown(){
  clearInterval(countdownInterval);
  countdownInterval = null;
  countdown = 25 * 60;
  countdownElement.textContent = formatTime(countdown);
}

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

countdownElement.textContent = formatTime(countdown);
