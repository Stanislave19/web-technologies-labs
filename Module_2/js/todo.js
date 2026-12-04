requireUser();

const taskInput = document.querySelector("#taskInput");
const addButton = document.querySelector("#addButton");
const todoList = document.querySelector("#todoList");
const unlock = document.querySelector("#unlock");

let tasks = loadTasks();

// Відображення списку справ
function renderTasks() {
  todoList.innerHTML = "";

  tasks.forEach(function (task, index) {
    const li = document.createElement("li");
    if (task.done) {
      li.classList.add("completed");
    }
    if (task.text === MAIN_TASK) {
      li.classList.add("main");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", function () {
      task.done = checkbox.checked;
      saveTasks(tasks);
      renderTasks();
    });

    const span = document.createElement("span");
    span.textContent = task.text;

    li.appendChild(checkbox);
    li.appendChild(span);

    // Головну справу видалити не можна
    if (task.text !== MAIN_TASK) {
      const del = document.createElement("button");
      del.className = "delete";
      del.textContent = "✕";
      del.addEventListener("click", function () {
        tasks.splice(index, 1);
        saveTasks(tasks);
        renderTasks();
      });
      li.appendChild(del);
    }

    todoList.appendChild(li);
  });

  checkUnlock();
}

// Кнопка переходу на тест з'являється після виконання головної справи
function checkUnlock() {
  const mainTask = tasks.find(function (task) {
    return task.text === MAIN_TASK;
  });

  if (mainTask && mainTask.done) {
    unlock.classList.add("show");
    localStorage.setItem("webStudied", "true");
  } else {
    unlock.classList.remove("show");
    localStorage.removeItem("webStudied");
  }
}

// Додавання нової справи
function addTask() {
  const text = taskInput.value.trim();
  if (text === "") {
    return;
  }
  tasks.push({ text: text, done: false });
  saveTasks(tasks);
  taskInput.value = "";
  renderTasks();
}

addButton.addEventListener("click", addTask);
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

renderTasks();
