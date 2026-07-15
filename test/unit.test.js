import assert from "node:assert/strict";
import test from "node:test";

import { activeTodos, addTodo } from "../src/todos.js";

test("addTodo normalizes a non-empty title", () => {
  assert.deepEqual(addTodo([], "  ship fix  "), [
    { id: 1, title: "ship fix", completed: false },
  ]);
});

test("activeTodos excludes completed entries", () => {
  assert.deepEqual(
    activeTodos([
      { id: 1, title: "done", completed: true },
      { id: 2, title: "open", completed: false },
    ]),
    [{ id: 2, title: "open", completed: false }],
  );
});
