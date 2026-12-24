import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";

test("the guide ships with a sprite sheet", () => {
  assert.ok(existsSync("public/character/walk.png"));
});

test("the walk loops in eight steps and stops on idle", async () => {
  assert.ok(existsSync("src/config/character.ts"));
  const { walkFrame } = await import("../src/config/character.ts");
  assert.deepEqual(Array.from({ length: 9 }, (_, i) => walkFrame(i, true)), [0,1,2,3,4,5,6,7,0]);
  assert.equal(walkFrame(3.7, false), 8);
});

test("scrubbing into and out of the chair reverses the sit before walking", async () => {
  const { seatedFrame } = await import("../src/config/character.ts");
  assert.equal(typeof seatedFrame, "function");
  const progress = [.8, .89, .92, .95, 1, .95, .92, .89, .8];
  assert.deepEqual(progress.map(p => seatedFrame(p, 0)), [null, 0, 1, 2, 3, 2, 1, 0, null]);
  assert.equal(seatedFrame(1, .2), 4);
  assert.equal(seatedFrame(.92, .2), 1);
});

test("the guide stands back up before the street resumes and catches all four badges", async () => {
  const { roadTime, seatedFrame, catchAt } = await import("../src/config/character.ts");
  assert.equal(seatedFrame(1.35, 0), 0);
  assert.equal(seatedFrame(1.5, 0), null);
  assert.equal(roadTime(1.35), roadTime(.89));
  assert.ok(roadTime(1.5) > roadTime(1.35));
  for (const beat of [1.62, 1.82, 2.02, 2.22]) {
    assert.equal(catchAt(beat), true);
    assert.equal(catchAt(beat + .1), false);
  }
  assert.equal(catchAt(3.5), false);
});

test("the guide greets the meetup on arrival and walks back toward Fiix on reversal", async () => {
  const { walkFrame } = await import("../src/config/character.ts");
  assert.equal(walkFrame(3, true, 4.7, 1), 3);
  assert.equal(walkFrame(3, false, 5.2, 1), 10);
  assert.equal(walkFrame(3, true, 5.1, -1), 3);
});

test("Connect stops the road, waves from the bench, and stands on reverse scroll", async () => {
  const { roadTime, seated, seatedFrame } = await import("../src/config/character.ts");
  const wave = Array.from({ length: 9 }, (_, i) => seatedFrame(6.3, i / 10));
  assert.deepEqual(wave, [5,6,7,8,9,8,7,6,5]);
  assert.ok(Math.max(...wave) < seated.frames);
  assert.equal(roadTime(6.3), roadTime(6.06));
  assert.equal(seatedFrame(6.08, 0), 1);
  assert.equal(seatedFrame(6, 0), null);
  assert.ok(roadTime(6) < roadTime(6.06));
});
