export function formatTodoCount(count) {
  if (typeof count !== "number" || !Number.isInteger(count) || count < 0) {
    throw new TypeError("count must be a non-negative integer");
  }

  if (count === 0) {
    return "No todos";
  }

  return count === 1 ? "1 todo" : `${count} todos`;
}
