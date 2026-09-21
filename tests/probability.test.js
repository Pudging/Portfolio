import test from "node:test";
import assert from "node:assert/strict";
import { openingProbability } from "../src/probability.js";
const choose = (n, k) => {
  let value = 1;
  for (let i = 1; i <= k; i++) value = (value * (n - i + 1)) / i;
  return value;
};
test("opening odds agree with exact combination counts across every slider value", () => {
  for (let copies = 1; copies <= 15; copies++) {
    const exact = 100 * (1 - choose(40 - copies, 5) / choose(40, 5));
    assert.ok(Math.abs(openingProbability(copies) - exact) < 1e-10);
    if (copies > 1)
      assert.ok(openingProbability(copies) > openingProbability(copies - 1));
  }
});
test("known boundaries: no starters, one starter, all starters", () => {
  assert.equal(openingProbability(0), 0);
  assert.ok(Math.abs(openingProbability(1) - 12.5) < 1e-10);
  assert.equal(openingProbability(40), 100);
});
