import { loadTasks, saveTasks, loadTheme, saveTheme } from './modules/storage.js';
import { renderTaskList, renderStats } from './modules/render.js';
import { validateTaskInput, MAX_TASK_LENGTH } from './modules/validation.js';

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const errorEl = document.getElementById('form-error');
const charCountEl = document.getElementById('char-count');
const taskListEl = document.getElementById('task-list');
const statsEl = document.getElementById('task-stats');
const themeBtn = document.getElementById('theme-toggle');
const filterButtons = document.querySelectorAll('.filter-btn');

let tasks = loadTasks();
let currentFilter = 'all';

function createTask(text) {
  return {
    id: Date.now() + Math.floor(Math.random() * 1000),
    text,
    completed: false,
    createdAt: new Date().toISOString()
  };
}

function getFilteredTasks() {
  if (currentFilter === 'active') return tasks.filter((t) => !t.completed);
  if (currentFilter === 'completed') return tasks.filter((t) => t.completed);
  return tasks;
}

function syncUI() {
  saveTasks(tasks);
  renderTaskList(taskListEl, getFilteredTasks());
  renderStats(statsEl, tasks);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  saveTheme(theme);
  themeBtn.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
}

input.addEventListener('input', () => {
  charCountEl.textContent = `${input.value.length} / ${MAX_TASK_LENGTH}`;
  if (errorEl.textContent) errorEl.textContent = '';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const check = validateTaskInput(input.value);

  if (!check.valid) {
    errorEl.textContent = check.message;
    return;
  }

  tasks.unshift(createTask(check.value));
  input.value = '';
  charCountEl.textContent = `0 / ${MAX_TASK_LENGTH}`;
  errorEl.textContent = '';
  syncUI();
});

taskListEl.addEventListener('click', (e) => {
  const taskEl = e.target.closest('.task');
  if (!taskEl) return;

  const taskId = Number(taskEl.dataset.id);
  const index = tasks.findIndex((t) => t.id === taskId);
  if (index === -1) return;

  if (e.target.classList.contains('delete-btn')) {
    if (confirm('Delete this task?')) {
      tasks.splice(index, 1);
      syncUI();
    }
    return;
  }

  if (e.target.classList.contains('edit-btn')) {
    const updated = prompt('Edit task:', tasks[index].text);
    if (updated === null) return;
    const check = validateTaskInput(updated);
    if (!check.valid) {
      alert(check.message);
      return;
    }
    tasks[index].text = check.value;
    syncUI();
    return;
  }

  if (e.target.type === 'checkbox') {
    tasks[index].completed = e.target.checked;
    syncUI();
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
    renderTaskList(taskListEl, getFilteredTasks());
  });
});

themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});

applyTheme(loadTheme());
renderTaskList(taskListEl, getFilteredTasks());
renderStats(statsEl, tasks);