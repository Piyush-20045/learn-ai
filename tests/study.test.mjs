import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { lessons } from "../data/course.ts";
import {
  finishLesson, nextLesson, selectStep, sessionPlan, stepLabel,
  stepMinutes, steps, weeklyGoals,
} from "../lib/study.ts";

// Node's native TS runner needs file extensions on the schema's relative imports.
const schema = new URL("../lib/progress.ts", import.meta.url).href;
const hook = registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL === schema && specifier.startsWith(".")) {
      return next(specifier + ".ts", context);
    }
    return next(specifier, context);
  },
});
const { initial, backupSchema, progressSchema } = await import(schema);
hook.deregister();

const at = "2026-12-20T18:00:00.000Z";
const today = "2026-12-20";
const tomorrow = "2026-12-21";

test("every day has a weekly goal and six steps within its time estimate", () => {
  assert.equal(steps.length, 6);
  for (const lesson of lessons) {
    assert.ok(weeklyGoals[lesson.week - 1]);
    const minutes = steps.map((_, i) => stepMinutes(lesson, i));
    assert.ok(minutes.every(n => n > 0));
    assert.equal(minutes.reduce((a, b) => a + b), lesson.minutes);
  }
});

test("the next session follows the path and resumes the saved step after reload", () => {
  const p = initial();
  assert.equal(nextLesson(lessons, p).day, 1);
  selectStep(p, 1, 2);
  p.skipPython = true;
  assert.equal(nextLesson(lessons, p).day, 8);
  for (const i of [0, 1, 2]) selectStep(p, 10, i + 1, i);
  const restored = progressSchema.parse(JSON.parse(JSON.stringify(p)));
  assert.equal(nextLesson(lessons, restored).day, 10);
  assert.equal(stepLabel(restored, 10), "Step 4 of 6 · Test");
  selectStep(restored, 10, 2);
  selectStep(restored, 10, 3, 2);
  assert.deepEqual(restored.study[10].done, [0, 1, 2]);
  assert.deepEqual(restored.completed, {});
  assert.deepEqual(restored.reviews, {});
  assert.deepEqual(restored.study[1], { current: 2, done: [] });
});

test("short sessions allow partial builds and account for time already studied", () => {
  const p = initial();
  const lesson = lessons[9];
  p.target = 25;
  assert.match(sessionPlan(lesson, p, today), /10 min on Build/);
  p.sessions[today] = 600;
  assert.match(sessionPlan(lesson, p, today), /Pause before Build/);
  selectStep(p, 10, 2);
  assert.match(sessionPlan(lesson, p, today), /15 min on Build/);
  p.sessions[today] = 1500;
  assert.match(sessionPlan(lesson, p, today), /goal reached/);
  assert.match(sessionPlan(lesson, p, tomorrow), /5 min on Test/);
});

test("only explicit completion schedules cards, and repeating it preserves history", () => {
  const p = initial();
  selectStep(p, 10, 5);
  assert.deepEqual(p.reviews, {});
  finishLesson(p, 10, at, tomorrow);
  assert.deepEqual(Object.keys(p.reviews), ["10-0", "10-1"]);
  for (const card of Object.values(p.reviews)) {
    assert.deepEqual(card, { due: tomorrow, step: 0, history: [] });
  }
  p.reviews["10-0"].history.push({ at, rating: "Good" });
  const before = structuredClone(p);
  finishLesson(p, 10, "2026-12-21T01:00:00.000Z", "2026-12-22");
  assert.deepEqual(p, before);
  assert.equal(stepLabel(p, 10), undefined);
  for (const { day } of lessons) finishLesson(p, day, at, tomorrow);
  assert.equal(nextLesson(lessons, progressSchema.parse(p)), undefined);
});

test("pre-session backups keep notes, project evidence, completion and review history", () => {
  const old = initial();
  delete old.study;
  delete old.practice;
  finishLesson(old, 6, at, tomorrow);
  old.notes[6] = { at, text: "Budget for the reply first." };
  old.projects[0].checks[0] = true;
  old.reviews["6-0"].history.push({ at, rating: "Hard" });
  const restore = progress => backupSchema.parse({ theme: "dark", progress }).progress;
  assert.deepEqual(restore(old), { ...old, study: {}, practice: initial().practice });
  old.version = 1;
  delete old.originalFirstDay;
  delete old.skipPython;
  const migrated = restore(old);
  assert.deepEqual(migrated.study, {});
  assert.deepEqual(migrated.practice, initial().practice);
  assert.equal(migrated.completed[10], at);
  assert.deepEqual(migrated.notes[10], old.notes[6]);
  assert.deepEqual(migrated.reviews["10-0"], old.reviews["6-0"]);
  assert.deepEqual(migrated.projects, old.projects);
});

test("invalid days, step indexes and duplicate progress entries are rejected", () => {
  for (const study of [
    { 121: { current: 0, done: [] } },
    { 1: { current: 6, done: [] } },
    { 1: { current: 1, done: [-1] } },
    { 1: { current: 2, done: [0, 0] } },
  ]) {
    assert.equal(progressSchema.safeParse({ ...initial(), study }).success, false);
  }
});
