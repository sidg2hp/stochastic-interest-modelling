import test from "node:test";
import assert from "node:assert/strict";
import { yieldAt, simulate, feller } from "./model.mjs";
const p = { r: 0.05, k: 0.6, theta: 0.04, sigma: 0.12 };
test("CIR analytical yields agree with independently evaluated formula", () => {
  assert.ok(Math.abs(yieldAt(10, p) - 0.04104802018107563) < 1e-12);
  assert.equal(yieldAt(0, p), p.r);
  assert.ok(yieldAt(0.0001, p) > 0.0499);
});
test("seeded paths are reproducible, nonnegative and react to seed", () => {
  const a = simulate(p, 42);
  assert.deepEqual(a, simulate(p, 42));
  assert.notDeepEqual(a, simulate(p, 43));
  assert.ok(a.flat().every((x) => x >= 0 && Number.isFinite(x)));
  assert.equal(feller(p), true);
  assert.equal(feller({ ...p, sigma: 0.5 }), false);
});
