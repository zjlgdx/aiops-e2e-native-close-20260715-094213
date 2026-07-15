import assert from "node:assert/strict";
import test from "node:test";

import { activeTodos, addTodo } from "../src/todos.js";

test("a todo can be added and remains active", () => {
  const todos = addTodo([], "validate native close");
  assert.deepEqual(activeTodos(todos), todos);
});
