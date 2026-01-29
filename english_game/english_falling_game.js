const allWords = [
  { en: "apple", ko: "사과" },
  { en: "book", ko: "책" },
  { en: "school", ko: "학교" },
  { en: "friend", ko: "친구" },
  { en: "teacher", ko: "선생님" },
  { en: "family", ko: "가족" },
  { en: "water", ko: "물" },
  { en: "happy", ko: "행복한" },
  { en: "love", ko: "사랑" },
  { en: "play", ko: "놀다" }
  // 👉 나중에 단어 200개까지 추가 가능
];

const TOTAL_QUESTIONS = 20;
const MAX_STAGE = 10;

let stage = 1;
let questions = [];
let wrongWords = [];
let currentIndex = 0;
let score = 0;

let timer;
let topPos = 0;

window.onload = () => {
  startStage(allWords);
};

function startStage(wordPool) {
  questions = shuffle([...wordPool]).slice(0, TOTAL_QUESTIONS);
  wrongWords = [];
  currentIndex = 0;
  score = 0;
  nextQuestion();
}

function nextQuestion() {
  clearInterval(timer);
  document.getElementById("result").innerHTML = "";

  if (currentIndex >= TOTAL_QUESTIONS) {
    showScore();
    return;
  }

  topPos = 0;
  const word = questions[currentIndex];
  document.getElementById("word").textContent = word.en;
  document.getElementById("word").style.top = "0px";

  const options = shuffle([
    word.ko,
    ...shuffle(allWords.filter(w => w.ko !== word.ko)).slice(0, 4).map(w => w.ko)
  ]);

  const choicesDiv = document.querySelector(".choices");
  choicesDiv.innerHTML = "";

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt, word);
    choicesDiv.appendChild(btn);
  });

  timer = setInterval(() => fall(word), 30);
}

function fall(word) {
  topPos += 2;
  document.getElementById("word").style.top = topPos + "px";
  if (topPos > 460) {
    wrongWords.push(word);
    currentIndex++;
    nextQuestion();
  }
}

function checkAnswer(answer, word) {
  clearInterval(timer);
  const resultDiv = document.getElementById("result");

  if (answer === word.ko) {
    score++;
  } else {
    wrongWords.push(word);
    resultDiv.innerHTML = `<div class="wrong">❌</div>
      <div class="correct">정답: ${word.ko}</div>`;
  }

  currentIndex++;
  setTimeout(nextQuestion, 1200);
}

function showScore() {
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = `
    <h3>🎯 결과</h3>
    <p>${TOTAL_QUESTIONS}문제 중 ${score}개 정답 / ${TOTAL_QUESTIONS - score}개 오답</p>
    <button onclick="reviewWrong()">틀린 문제 복습</button>
    <button onclick="nextStage()">다음 단계</button>
  `;
}

function reviewWrong() {
  if (wrongWords.length === 0) {
    alert("틀린 문제가 없어요! 👍");
    return;
  }
  startStage(wrongWords);
}

function nextStage() {
  if (stage >= MAX_STAGE) {
    alert("🎉 모든 단계를 완료했어요!");
    return;
  }
  stage++;
  alert(`🚀 ${stage}단계 시작!`);
  startStage(allWords);
}

function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}
