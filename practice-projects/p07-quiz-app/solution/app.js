const TIME_PER_QUESTION = 15;
let index = 0;
let score = 0;
let timeLeft = TIME_PER_QUESTION;
let timerId = null;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('next');
const timerEl = document.getElementById('timer');

function showQuestion() {
  const current = QUESTIONS[index];
  document.getElementById('progress').textContent = `Question ${index + 1} of ${QUESTIONS.length}`;
  questionEl.textContent = current.q;
  answersEl.innerHTML = '';
  current.options.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.textContent = text;
    btn.addEventListener('click', () => choose(i));
    answersEl.appendChild(btn);
  });
  nextBtn.hidden = true;
  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  timeLeft = TIME_PER_QUESTION;
  timerEl.textContent = `⏱ ${timeLeft}`;
  timerId = setInterval(() => {                 // runs every 1000 ms (1 second)
    timeLeft -= 1;
    timerEl.textContent = `⏱ ${timeLeft}`;
    if (timeLeft === 0) choose(-1);             // time is up = wrong answer
  }, 1000);
}

function choose(chosen) {
  clearInterval(timerId);
  const { answer } = QUESTIONS[index];
  const buttons = answersEl.querySelectorAll('button');
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === answer) b.classList.add('correct');
    else if (i === chosen) b.classList.add('wrong');
  });
  if (chosen === answer) score += 1;
  nextBtn.textContent = index === QUESTIONS.length - 1 ? 'See my score' : 'Next →';
  nextBtn.hidden = false;
}

nextBtn.addEventListener('click', () => {
  index += 1;
  if (index < QUESTIONS.length) return showQuestion();
  const best = Math.max(score, Number(localStorage.getItem('quiz_best') || 0));
  localStorage.setItem('quiz_best', best);
  document.getElementById('quiz').innerHTML = `
    <div class="score">
      <h1>Quiz finished! 🎉</h1>
      <div class="big">${score} / ${QUESTIONS.length}</div>
      <p>Your best score: ${best}</p>
      <button class="next" onclick="location.reload()">Play again</button>
    </div>`;
});

showQuestion();
