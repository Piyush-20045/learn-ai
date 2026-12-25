import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { lessons } from "../data/course.ts";
import { labs } from "../data/labs.ts";
import { nextReview, dateKey } from "../lib/schedule.ts";

test("120 ordered days with unique routes and a weekly lab", () => {
  assert.equal(lessons.length, 120);
  assert.equal(new Set(lessons.map((l) => l.slug)).size, 120);
  for (const l of lessons) {
    assert.ok(l.check && l.task && l.title);
    assert.equal(Boolean(l.review), l.day % 7 === 0);
    assert.equal(new URL(l.url).protocol, "https:");
    assert.equal(l.title.startsWith("Week "), l.day % 7 === 0);
    assert.equal(l.status === "Published", !!labs[l.day - 1]);
  }
});
test("two months of intervals use local days", () => {
  const start = new Date(2026, 2, 7, 23, 59);
  assert.equal(dateKey(start, 1), "2026-03-08");
  let step = 0,
    last = 1;
  for (const n of [3, 7, 14, 30, 60]) {
    const r = nextReview(step, "Good", new Date(2026, 2, 7 + last, 23, 59));
    assert.equal(r.due, dateKey(start, n));
    last = n;
    step = r.step;
  }
  assert.equal(
    nextReview(4, "Again", new Date(2026, 11, 31)).due,
    "2027-01-01",
  );
  assert.equal(nextReview(2, "Easy").step, 4);
  assert.equal(nextReview(2, "Hard").step, 1);
});
test("all published Python examples run", () => {
  const expected = [
    "billing",
    "pay now",
    "1 billing\n2 access",
    "1 4\n2 9",
    "1 ok\n2 syntax\n3 field\n4 field",
    "",
    "[('money back', 'billing')]",
    "billing",
    "0.5 1",
    "104",
    "7.36",
    "0.5 0.867\n2 0.506",
    "billing",
    "replay billing True",
    "A billing billing billing\nB access access access\nC unknown unknown unknown\nD billing unknown billing\nE unknown billing billing",
    "correct 4 4 out of 5",
    "C unknown unknown access",
    "A correct\nB correct\nC correct\nD invalid\nE wrong",
    "C review uncertain\nB review missing\nD review extra\nE review invalid\nA billing accepted\nreview minutes 8",
    "majority 4 / 10 invalid 0 reviews 0 misses {'billing': 0, 'access': 3, 'unknown': 3}\nrules 6 / 10 invalid 0 reviews 7 misses {'billing': 2, 'access': 2, 'unknown': 0}\nreplay 6 / 10 invalid 3 reviews 5 misses {'billing': 3, 'access': 0, 'unknown': 1}",
    "v2 4 / 5\nv3 3 / 5\nC regression unknown unknown access\nE still wrong unknown billing billing",
  ];
  assert.deepEqual(
    labs.map((l) =>
      execFileSync("python3", ["-c", l.code], {
        encoding: "utf8",
        env: { ...process.env, OLLAMA_MODEL: "" },
      }).trim(),
    ),
    expected,
  );
});

test("a malformed unknown costs accuracy without adding review work", () => {
  const output = execFileSync("python3", ["-c", labs[19].code + `
replay["T9"] = "{}"
report("corrupt", model)`], { encoding: "utf8" });
  assert.match(output, /corrupt 5 \/ 10 invalid 4 reviews 5 misses .*'unknown': 2/);
});

test("a tied score can hide a regression and missing IDs stop grading", () => {
  const run = (change) => execFileSync("python3", [
    "-c", labs[20].code.replace("gold = ", change + "\ngold = "),
  ], { encoding: "utf8", stdio: "pipe" });
  assert.equal(run('v3["E"] = "unknown"').trim(),
    "v2 4 / 5\nv3 4 / 5\nC regression unknown unknown access\nE fix unknown billing unknown");
  assert.throws(() => run('del v3["D"]'), /check run IDs/);
});
