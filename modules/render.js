export function escapeHTML(str = '') {
  return String(str).replace(/[&<>"']/g, (tag) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[tag]));
}

export function renderTaskList(taskListElement, tasks) {
  taskListElement.innerHTML = '';

  if (!tasks.length) {
    taskListElement.innerHTML = `
      <li class="empty-state">
        <p>No tasks here yet. Add your first task!</p>
      </li>
    `;
    return;
  }

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = `task ${task.completed ? 'completed' : ''}`;
    li.dataset.id = String(task.id);

    li.innerHTML = `
      <label>
        <input type="checkbox" ${task.completed ? 'checked' : ''} aria-label="Mark task complete" />
        <span>${escapeHTML(task.text)}</span>
      </label>
      <div class="task-actions">
        <button type="button" class="icon-btn edit-btn" aria-label="Edit task">Edit</button>
        <button type="button" class="icon-btn delete-btn" aria-label="Delete task">Delete</button>
      </div>
    `;

    taskListElement.appendChild(li);
  });
}

export function renderStats(statsElement, allTasks) {
  const total = allTasks.length;
  const completed = allTasks.filter((t) => t.completed).length;
  const active = total - completed;
  statsElement.textContent = `${total} total · ${active} active · ${completed} done`;
}
