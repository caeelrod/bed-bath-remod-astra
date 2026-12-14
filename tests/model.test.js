import { test } from "node:test";
import assert from "node:assert/strict";
import {
  layout,
  sketch,
  estimate,
  summary,
  concepts,
  round,
} from "../src/model.js";
import { rooms, materials, photo } from "../src/rooms.js";
import { existsSync } from "node:fs";

test("sketch closure discrepancies remain visible", () => {
  const p = layout("existing");
  assert.equal(
    sketch.segments.reduce((a, b) => a + b),
    137.5,
  );
  assert.equal(p.s, 46.9);
  assert.deepEqual(p.doors, [
    [40, 23.5],
    [83.5, 24],
  ]);
});
test("product dimensions produce the expected clearances", () => {
  const p = layout("focus");
  assert.deepEqual([p.run, p.walk, p.spare, p.aisle], [132.8, 38, 15.2, 44.5]);
  assert.equal(layout("tub").spare, -8.8);
});
test("furniture overlaps only at the flagged tub conflict", () => {
  for (const id of Object.keys(concepts)) {
    const { items, w, end } = layout(id);
    const clashes = [];
    for (const [i, a] of items.entries()) {
      assert.ok(
        a.x >= 0 && a.y >= 0 && a.x + a.width <= w && a.y + a.depth <= end,
      );
      for (const b of items.slice(i + 1)) {
        const dx = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
        const dy = Math.min(a.y + a.depth, b.y + b.depth) - Math.max(a.y, b.y);
        if (dx > 0.01 && dy > 0.01) clashes.push([a.type, b.type, round(dy)]);
      }
    }
    assert.deepEqual(clashes, id === "tub" ? [["stand", "reach", 8.8]] : []);
  }
});
const data = { option: "focus", quotes: {}, paid: {}, reserve: 20, done: [] };
test("totals use only the active scope, reserve once, and distinct actuals", () => {
  assert.deepEqual(
    Object.keys(concepts).map((k) => estimate(data, k).total),
    [18480, 26340, 27540, 38520],
  );
  const edit = {
    ...data,
    quotes: { shower: 0, window: "" },
    paid: { window: 900 },
    entry: true,
  };
  assert.equal(estimate(edit).total, 26340 - 7200 * 1.2 + 1100 * 1.2);
  assert.equal(estimate(edit, "refresh").total, 18480 + 1100 * 1.2);
  assert.equal(estimate(edit).paid, 900);
  assert.match(summary({ ...edit, done: ["0-0"] }), /\[x\] Recheck/);
});
test("room palettes and local images resolve", () => {
  for (const room of rooms) {
    room.palette.forEach((id) => assert.ok(materials[id]));
    for (const light of [true, false])
      for (const night of [true, false])
        assert.ok(existsSync("public/" + photo(room.id, night, light)));
  }
});
