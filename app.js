const STORAGE_KEY = "myTodoTasks";

let tasks = [];
let currentFilter = "all";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const totalCount = document.querySelector("#total-count");
const emptyMessage = document.querySelector("#empty-message");
const clearCompletedButton = document.querySelector("#clear-completed");
const filterButtons = document.querySelectorAll("[data-filter]");

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Could not save tasks:", error);
    alert("Your browser could not save the tasks. Check browser storage settings.");
  }
}

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (!savedTasks) return;

    const parsedTasks = JSON.parse(savedTasks);
    if (Array.isArray(parsedTasks)) {
      // Keep only valid task objects so corrupted data cannot break rendering.
      tasks = parsedTasks.filter(task =>
        task &&
        typeof task.id === "string" &&
        typeof task.text === "string" &&
        typeof task.completed === "boolean"
      );
    }
  } catch (error) {
    console.error("Saved task data could not be read:", error);
    tasks = [];
    localStorage.removeItem(STORAGE_KEY);
  }
}

function getVisibleTasks() {
  if (currentFilter === "active") return tasks.filter(task => !task.completed);
  if (currentFilter === "done") return tasks.filter(task => task.completed);
  return tasks;
}

function renderTasks() {
  taskList.replaceChildren();

  const visibleTasks = getVisibleTasks();

  visibleTasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " completed" : ""}`;
    item.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.text} as ${task.completed ? "active" : "completed"}`);

    const text = document.createElement("span");
    text.className = "task-text";
    // textContent treats user input as text and prevents HTML/script injection.
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${task.text}`);

    item.append(checkbox, text, deleteButton);
    taskList.append(item);
  });

  const remaining = tasks.filter(task => !task.completed).length;
  taskCount.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  totalCount.textContent = `${tasks.length} total ${tasks.length === 1 ? "task" : "tasks"}`;
  emptyMessage.hidden = visibleTasks.length !== 0;
  emptyMessage.textContent = tasks.length === 0
    ? "No tasks yet. Add your first task above!"
    : "No tasks in this filter.";
  clearCompletedButton.disabled = !tasks.some(task => task.completed);

  filterButtons.forEach(button => {
    const selected = button.dataset.filter === currentFilter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    return;
  }

  tasks.push({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    completed: false
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
  taskInput.focus();
});

// One delegated listener handles checkbox changes and Delete button clicks.
taskList.addEventListener("click", event => {
  const item = event.target.closest(".task-item");
  if (!item) return;

  const task = tasks.find(entry => entry.id === item.dataset.id);
  if (!task) return;

  if (event.target.matches(".delete-button")) {
    tasks = tasks.filter(entry => entry.id !== task.id);
  } else if (event.target.matches(".task-checkbox")) {
    task.completed = event.target.checked;
  } else {
    return;
  }

  saveTasks();
  renderTasks();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
});

// Load saved data before the first render.
loadTasks();
renderTasks();
