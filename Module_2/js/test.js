requireUser();

// Доступ до тесту — лише після виконання головної справи
if (localStorage.getItem("webStudied") !== "true") {
  location.href = "todo.html";
}

const quiz = document.querySelector("#quiz");
const checkButton = document.querySelector("#checkButton");
const result = document.querySelector("#result");
const attemptsText = document.querySelector("#attemptsText");

let attempts = Number(localStorage.getItem("attempts")) || 0;
let checked = false;

// Усі спроби вичерпано — на сторінку навчання
if (attempts >= MAX_ATTEMPTS) {
  location.href = "learn.html";
}

function showAttempts() {
  attemptsText.textContent =
    "Спроба " + (attempts + 1) + " з " + MAX_ATTEMPTS +
    ". Питань: " + questions.length + ".";
}

// Відображення питань
function renderQuiz() {
  quiz.innerHTML = "";

  questions.forEach(function (q, index) {
    const block = document.createElement("div");
    block.className = "question-block";

    const title = document.createElement("h3");
    title.textContent = (index + 1) + ". " + q.question;
    block.appendChild(title);

    q.answers.forEach(function (answer, answerIndex) {
      const row = document.createElement("div");
      row.className = "answer-block";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "question" + index;
      radio.value = answerIndex;
      radio.id = "q" + index + "a" + answerIndex;

      const label = document.createElement("label");
      label.htmlFor = radio.id;
      label.textContent = answer;

      row.addEventListener("click", function () {
        if (!checked) {
          radio.checked = true;
          block.classList.remove("unanswered");
        }
      });

      row.appendChild(radio);
      row.appendChild(label);
      block.appendChild(row);
    });

    quiz.appendChild(block);
  });
}

// Перевірка відповідей
function checkAnswers() {
  const blocks = document.querySelectorAll(".question-block");
  let unanswered = 0;

  questions.forEach(function (q, index) {
    if (!document.querySelector('input[name="question' + index + '"]:checked')) {
      unanswered++;
      blocks[index].classList.add("unanswered");
    }
  });

  if (unanswered > 0) {
    result.className = "show fail";
    result.textContent = "Дайте відповідь на всі питання (без відповіді: " + unanswered + ").";
    return;
  }

  let score = 0;

  questions.forEach(function (q, index) {
    const selected = Number(
      document.querySelector('input[name="question' + index + '"]:checked').value
    );
    const rows = blocks[index].querySelectorAll(".answer-block");

    if (selected === q.correct) {
      score++;
    } else {
      rows[selected].classList.add("wrong");
    }
    rows[q.correct].classList.add("correct");
    rows.forEach(function (row) {
      row.querySelector("input").disabled = true;
    });
  });

  checked = true;
  checkButton.disabled = true;
  showResult(score);
}

// Результат і подальший маршрут користувача
function showResult(score) {
  result.innerHTML = "";

  const scoreLine = document.createElement("div");
  scoreLine.className = "score";
  scoreLine.textContent = "Результат: " + score + " / " + questions.length;
  result.appendChild(scoreLine);

  const text = document.createElement("p");
  const button = document.createElement("a");
  button.className = "btn";

  if (score === questions.length) {
    // Максимальний бал — відкриваємо гру
    localStorage.setItem("testPassed", "true");
    completeTask(TEST_TASK);
    result.className = "show success";
    text.textContent = "Вітаємо, " + userName + "! Тест пройдено на максимальний бал.";
    button.textContent = "Грати у хрестики-нулики";
    button.href = "game.html";
    button.classList.add("green");
  } else {
    attempts++;
    localStorage.setItem("attempts", attempts);
    result.className = "show fail";

    if (attempts < MAX_ATTEMPTS) {
      text.textContent = "Потрібно " + questions.length + " / " + questions.length +
        ". Залишилось спроб: " + (MAX_ATTEMPTS - attempts) + ".";
      button.textContent = "Пройти тест ще раз";
      button.href = "#";
      button.addEventListener("click", function (event) {
        event.preventDefault();
        restartQuiz();
      });
    } else {
      text.textContent = "Ви використали всі " + MAX_ATTEMPTS +
        " спроби. Повторіть матеріал і поверніться до тесту.";
      button.textContent = "Перейти до навчання";
      button.href = "learn.html";
    }
  }

  result.appendChild(text);
  result.appendChild(button);
}

// Нова спроба: питання у випадковому порядку
function restartQuiz() {
  questions.sort(function () {
    return Math.random() - 0.5;
  });
  checked = false;
  checkButton.disabled = false;
  result.className = "";
  showAttempts();
  renderQuiz();
  window.scrollTo(0, 0);
}

checkButton.addEventListener("click", checkAnswers);
showAttempts();
renderQuiz();
