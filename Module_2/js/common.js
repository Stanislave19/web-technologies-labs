// Спільні дані і функції для всіх сторінок проекту

const MAIN_TASK = "Вивчити web технології";
const TEST_TASK = "Пройти тест з основ web технологій";
const GAME_TASK = "Зіграти у хрестики-нулики";
const MAX_ATTEMPTS = 3;

const userName = localStorage.getItem("userName");

// Якщо користувач не зареєстрований — повертаємо на реєстрацію
function requireUser() {
  if (!userName) {
    location.href = "index.html";
  }
}

// Ім'я користувача в шапці
const userLabel = document.querySelector(".user");
if (userLabel && userName) {
  userLabel.textContent = "Користувач: " + userName;
}

// Робота зі списком справ у localStorage
function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    return JSON.parse(saved);
  }
  return [
    { text: "Зареєструватися на курс", done: true },
    { text: MAIN_TASK, done: false },
    { text: TEST_TASK, done: false },
    { text: GAME_TASK, done: false }
  ];
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Позначити справу виконаною (викликається з тесту і гри)
function completeTask(text) {
  const tasks = loadTasks();
  tasks.forEach(function (task) {
    if (task.text === text) {
      task.done = true;
    }
  });
  saveTasks(tasks);
}

// Повний вихід: очищення всіх даних і перехід на реєстрацію
function logout() {
  localStorage.clear();
  location.href = "index.html";
}
