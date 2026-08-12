const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

// Load existing todos from backend
async function loadTodos() {
  try {
    const res = await fetch('/api/todos');
    if (!res.ok) throw new Error('Failed to load todos');
    const todos = await res.json();
    list.innerHTML = '';
    todos.forEach(renderTodo);
  } catch (err) {
    console.error(err);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  try {
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    if (!res.ok) throw new Error('Failed to add todo');
    const todo = await res.json();
    renderTodo(todo);
    input.value = '';
    input.focus();
  } catch (err) {
    console.error(err);
  }
});

function renderTodo(todo) {
  const item = document.createElement('li');
  item.className = 'todo-item';
  item.dataset.id = todo.id;

  const label = document.createElement('span');
  label.textContent = todo.text;

  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.textContent = 'Delete';
  removeButton.addEventListener('click', async () => {
    try {
      const res = await fetch(`/api/todos/${encodeURIComponent(todo.id)}`, { method: 'DELETE' });
      if (res.status === 204) {
        item.remove();
      } else {
        console.error('Failed to delete');
      }
    } catch (err) {
      console.error(err);
    }
  });

  item.append(label, removeButton);
  list.appendChild(item);
}

// Initial load
document.addEventListener('DOMContentLoaded', loadTodos);
