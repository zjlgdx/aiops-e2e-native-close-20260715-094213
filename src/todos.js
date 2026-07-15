export function addTodo(todos, title) {
  const normalized = title.trim();
  if (!normalized) {
    throw new Error("title must not be empty");
  }

  return [...todos, { id: todos.length + 1, title: normalized, completed: false }];
}

export function activeTodos(todos) {
  return todos.filter((todo) => !todo.completed);
}
