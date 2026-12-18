const STORAGE_KEY = 'tasks';
const THEME_KEY = 'taskflow_theme';

export const saveTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const loadTasks = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme);
};

export const loadTheme = () => localStorage.getItem(THEME_KEY) || 'light';
