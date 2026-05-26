import { saveTasks, loadTasks } from "./modules/storage.js";

import { renderTaskList } from "./modules/render.js";

import { validateTaskInput } from "./modules/validation.js";

let tasks = loadTasks();

const taskForm = document.getElementById("task-form");

const taskInput = document.getElementById("task-input");

const taskList = document.getElementById("task-list");

const errorMessage = document.getElementById("error-message");

const taskCount = document.getElementById("task-count");

const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

render();

function createTask(text) {

  return {
    id: Date.now(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };
}

function render() {

  let filteredTasks = tasks;

  if (currentFilter === "active") {
    filteredTasks = tasks.filter(task => !task.completed);
  }

  if (currentFilter === "completed") {
    filteredTasks = tasks.filter(task => task.completed);
  }

  renderTaskList(taskList, filteredTasks);

  const activeTasks = tasks.filter(task => !task.completed);

  taskCount.textContent =
    `${activeTasks.length} active tasks`;
}

taskForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const error = validateTaskInput(taskInput.value);

  if (error !== "") {
    errorMessage.textContent = error;
    return;
  }

  errorMessage.textContent = "";

  const newTask = createTask(taskInput.value);

  tasks.push(newTask);

  saveTasks(tasks);

  render();

  taskInput.value = "";
});

taskList.addEventListener("click", (e) => {

  const taskElement = e.target.closest(".task");

  if (!taskElement) return;

  const taskId = Number(taskElement.dataset.id);

  const taskIndex =
    tasks.findIndex(task => task.id === taskId);

  if (e.target.classList.contains("delete-btn")) {

    const confirmDelete =
      confirm("Delete this task?");

    if (confirmDelete) {

      tasks.splice(taskIndex, 1);

      saveTasks(tasks);

      render();
    }
  }

  if (e.target.type === "checkbox") {

    tasks[taskIndex].completed =
      e.target.checked;

    saveTasks(tasks);

    render();
  }
});

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    currentFilter = button.dataset.filter;

    render();
  });
});