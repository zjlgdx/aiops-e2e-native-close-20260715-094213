import assert from "node:assert/strict";
import test from "node:test";

import { formatTodoCount } from "../src/todo-count.js";

test("formatTodoCount describes an empty todo list", () => {
  assert.equal(formatTodoCount(0), "No todos");
});

test("formatTodoCount uses the singular form for one todo", () => {
  assert.equal(formatTodoCount(1), "1 todo");
});

test("formatTodoCount uses the plural form for multiple todos", () => {
  assert.equal(formatTodoCount(2), "2 todos");
});

test("formatTodoCount rejects negative counts", () => {
  assert.throws(
    () => formatTodoCount(-1),
    new TypeError("count must be a non-negative integer"),
  );
});

test("formatTodoCount rejects fractional counts", () => {
  assert.throws(
    () => formatTodoCount(1.5),
    new TypeError("count must be a non-negative integer"),
  );
});

test("formatTodoCount rejects non-number inputs", () => {
  for (const count of ["2", null, undefined, {}, Number.NaN]) {
    assert.throws(
      () => formatTodoCount(count),
      new TypeError("count must be a non-negative integer"),
    );
  }
});
