import test from "node:test";
import assert from "node:assert/strict";
import * as d from "../src/domain/tasks.ts";
test("tasks rules", () => {
  const t = d.newTask("a", " read ");
  assert.equal(t.text, "read");
  assert.equal(d.completed(d.toggle([t], "a")), 1);
  assert.equal(t.done, false);
  assert.throws(() => d.newTask("b", " "));
});
