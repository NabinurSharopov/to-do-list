function loadTasks() {
  const savedTasks = localStorage.getItem("todoTasks");
  if (savedTasks) {
    return JSON.parse(savedTasks);
  } else {
    return [
      { id: 1, text: "Personal Work No. 1", completed: true },
      { id: 2, text: "Personal Work No. 2", completed: false },
      { id: 3, text: "Personal Work No. 3", completed: false },
    ];
  }
}

function saveTasks() {
  localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

let tasks = loadTasks();

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const tasksContainer = document.getElementById("tasksContainer");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const taskTemplate = document.getElementById("taskTemplate");

function renderTasks() {
  if (!tasksContainer) return;
  tasksContainer.innerHTML = "";

  tasks.forEach((task) => {
  const clone = taskTemplate.content.cloneNode(true);

    const taskToggle = clone.querySelector(".task-toggle");
    const taskCheckbox = clone.querySelector(".task-checkbox");
    const checkIcon = clone.querySelector(".check-icon");
    const taskText = clone.querySelector(".task-text");
    const deleteBtn = clone.querySelector(".delete-btn");

    taskText.textContent = task.text;

    if (task.completed) {
      taskCheckbox.classList.remove("border-gray-400");
      taskCheckbox.classList.add("border-[#DF8733]");

      checkIcon.classList.remove("hidden");

      taskText.classList.remove("text-[#3A3A3A]");
      taskText.classList.add("text-gray-400", "line-through", "decoration-2");
    }

    taskToggle.addEventListener("click", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      renderTasks();
    });

    tasksContainer.appendChild(clone);
  });

  saveTasks();
}
function addTask() {
  const textValue = taskInput.value.trim();
  if (textValue) {
    tasks.push({
      id: Date.now(),
      text: textValue,
      completed: false,
    });
    taskInput.value = "";
    renderTasks();
  }
}

function clearCompleted() {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

clearCompletedBtn.addEventListener("click", clearCompleted);

document.addEventListener("DOMContentLoaded", renderTasks);
