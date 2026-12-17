interface TodoItem {
  title: string;
  dueDate: string;
}

const form = document.getElementById('todo-form') as HTMLFormElement;
const titleInput = document.getElementById('title-input') as HTMLInputElement;
const dateInput = document.getElementById('date-input') as HTMLInputElement;
const todoList = document.getElementById('todo-list') as HTMLUListElement;

const todos: TodoItem[] = [];

function renderTodos(): void {
  todoList.innerHTML = '';

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.textContent = `${todo.title} -> ${todo.dueDate}`;
    todoList.appendChild(li);
  });
}

form.addEventListener('submit', (event: SubmitEvent) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const dueDate = dateInput.value;

  if (!title || !dueDate) {
    return;
  }

  todos.push({ title, dueDate });
  renderTodos();

  form.reset();
  titleInput.focus();
});