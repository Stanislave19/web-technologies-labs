// Отримуємо елементи сторінки
const quiz = document.querySelector("#quiz");
const checkButton = document.querySelector("#checkButton");
const restartButton = document.querySelector("#restartButton");
const result = document.querySelector("#result");
const progressText = document.querySelector("#progressText");
const progressFill = document.querySelector("#progressFill");

// Масив з питаннями (заповнюється з файлу questions.json)
let data = [];

// Чи вже була виконана перевірка
let checked = false;

// 1. Завантаження питань з JSON-файлу
fetch("questions.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (questions) {
        data = questions;
        renderQuiz();
    })
    .catch(function () {
        result.className = "warning";
        result.textContent =
            "Не вдалося завантажити questions.json. " +
            "Відкрийте сторінку через локальний сервер (наприклад, Live Server).";
    });

// 2. Відображення питань і варіантів відповідей
function renderQuiz() {
    quiz.innerHTML = "";

    data.forEach(function (questionData, index) {
        // Блок одного питання
        const questionBlock = document.createElement("div");
        questionBlock.className = "question-block";

        // Заголовок питання
        const questionTitle = document.createElement("h3");
        questionTitle.textContent = (index + 1) + ". " + questionData.question;
        questionBlock.appendChild(questionTitle);

        // Варіанти відповідей
        questionData.answers.forEach(function (answer, answerIndex) {
            const answerBlock = document.createElement("div");
            answerBlock.className = "answer-block";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "question" + index;   // одна група на питання
            radio.value = answerIndex;
            radio.id = "q" + index + "a" + answerIndex;

            const label = document.createElement("label");
            label.htmlFor = radio.id;
            label.textContent = answer;

            // Клік по всьому рядку теж вибирає відповідь
            answerBlock.addEventListener("click", function () {
                if (!checked) {
                    radio.checked = true;
                    questionBlock.classList.remove("unanswered");
                    updateProgress();
                }
            });

            answerBlock.appendChild(radio);
            answerBlock.appendChild(label);
            questionBlock.appendChild(answerBlock);
        });

        quiz.appendChild(questionBlock);
    });

    updateProgress();
}

// 3. Індикатор кількості виконаних питань
function updateProgress() {
    const answered = document.querySelectorAll("#quiz input:checked").length;
    progressText.textContent = "Відповідей: " + answered + " із " + data.length;
    progressFill.style.width = (data.length ? answered / data.length * 100 : 0) + "%";
}

// 4. Перевірка відповідей і підрахунок результату
function checkAnswers() {
    if (checked || data.length === 0) {
        return;
    }

    const questionBlocks = document.querySelectorAll(".question-block");

    // Спочатку перевіряємо, чи на всі питання є відповідь
    let unansweredCount = 0;
    data.forEach(function (questionData, index) {
        const selectedAnswer = document.querySelector(
            'input[name="question' + index + '"]:checked'
        );
        if (selectedAnswer === null) {
            unansweredCount++;
            questionBlocks[index].classList.add("unanswered");
        }
    });

    if (unansweredCount > 0) {
        result.className = "warning";
        result.textContent =
            "Питань без відповіді: " + unansweredCount +
            " (виділені жовтим). Оберіть відповідь на кожне питання.";
        return;
    }

    // Підрахунок правильних відповідей
    let score = 0;

    data.forEach(function (questionData, index) {
        const selectedAnswer = document.querySelector(
            'input[name="question' + index + '"]:checked'
        );
        const answerBlocks = questionBlocks[index].querySelectorAll(".answer-block");
        const selectedIndex = Number(selectedAnswer.value);

        if (selectedIndex === questionData.correct) {
            score++;
        } else {
            // неправильна вибрана відповідь — червоним
            answerBlocks[selectedIndex].classList.add("wrong");
        }

        // правильна відповідь — зеленим
        answerBlocks[questionData.correct].classList.add("correct");

        // блокуємо зміну відповідей після перевірки
        answerBlocks.forEach(function (block) {
            block.classList.add("disabled");
            block.querySelector("input").disabled = true;
        });
    });

    checked = true;
    checkButton.disabled = true;
    showResult(score);
}

// 5. Виведення результату
function showResult(score) {
    const percent = Math.round(score / data.length * 100);

    let grade;
    if (percent >= 90) {
        grade = "Відмінний результат!";
    } else if (percent >= 70) {
        grade = "Добрий результат.";
    } else if (percent >= 50) {
        grade = "Задовільний результат.";
    } else {
        grade = "Спробуйте пройти тест ще раз.";
    }

    result.className = "show";
    result.innerHTML = "";

    const scoreLine = document.createElement("div");
    scoreLine.className = "score";
    scoreLine.textContent =
        "Ваш результат: " + score + "/" + data.length + " правильних відповідей";

    const percentLine = document.createElement("div");
    percentLine.textContent = "Результат: " + percent + " %";

    const gradeLine = document.createElement("div");
    gradeLine.className = "grade";
    gradeLine.textContent = grade;

    result.appendChild(scoreLine);
    result.appendChild(percentLine);
    result.appendChild(gradeLine);
}

// 6. Повторне проходження тесту (питання у випадковому порядку)
function restartQuiz() {
    data.sort(function () {
        return Math.random() - 0.5;
    });
    checked = false;
    checkButton.disabled = false;
    result.className = "";
    result.textContent = "";
    renderQuiz();
    window.scrollTo(0, 0);
}

checkButton.addEventListener("click", checkAnswers);
restartButton.addEventListener("click", restartQuiz);
