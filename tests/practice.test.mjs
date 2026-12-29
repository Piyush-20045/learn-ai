import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { lessons } from "../data/course.ts";
import { dailyQuiz, quiz, kinds } from "../data/quiz.ts";
import { demos, labs, portfolio } from "../data/drills.ts";
import { projects } from "../data/projects.ts";
import { finishLesson, selectStep } from "../lib/study.ts";
import { nextReview } from "../lib/schedule.ts";

const modules = ["progress", "practice"].map(name => new URL("../lib/" + name + ".ts", import.meta.url).href);
const hook = registerHooks({
  resolve(specifier, context, next) {
    if (modules.includes(context.parentURL) && specifier.startsWith(".")) {
      return next(specifier + ".ts", context);
    }
    return next(specifier, context);
  },
});
const { initial, backupSchema, progressSchema } = await import(modules[0]);
const { subjects, evidenceFor, practicalResult, recordAnswer, choiceOrder, priority, questionDay } = await import(modules[1]);
hook.deregister();

const at = "2026-12-28T12:00:00.000Z";
const proof = { at, observation: "Two calls reached the handler", checks: [true, true, true] };
const restore = progress => backupSchema.parse(JSON.parse(JSON.stringify({theme:"light", progress}))).progress;

test("120 quizzes cover all three skills using only material already reached on each path", () => {
  const prompts = new Set();
  for (const {day} of lessons) {
    const ids = dailyQuiz(day);
    assert.equal(ids[0], String(day));
    assert.deepEqual(ids.map(id => quiz[id].kind).sort(), [...kinds].sort());
    assert.ok(ids.every(id => questionDay(id) <= day && (day < 8 || questionDay(id) >= 8)));
  }
  for (const [id, card] of Object.entries(quiz)) {
    assert.equal(new Set(card.choices).size, 3);
    assert.ok(card.choices.every(Boolean) && card.why && card.prompt);
    assert.ok(!prompts.has(card.prompt));
    prompts.add(card.prompt);
    assert.deepEqual(choiceOrder(id, 0).sort(), [0, 1, 2]);
    assert.notEqual(choiceOrder(id, 0)[0], choiceOrder(id, 1)[0]);
  }
});

test("retry replaces a score without erasing the first attempt or awarding practical credit", () => {
  const p = initial();
  const row = () => evidenceFor(p, subjects[0]);
  selectStep(p, 1, 4);
  assert.equal(row().quizCount, 0);
  recordAnswer(p.practice, "1", 1, at);
  recordAnswer(p.practice, "1p", null, at);
  recordAnswer(p.practice, "1d", 0, at);
  assert.equal(row().correct, 1);
  assert.equal(row().quizCount, 2);
  assert.equal(row().skipped, 1);
  assert.deepEqual(row().missed, ["1","1p"]);
  for (const id of ["1","1p","1"]) recordAnswer(p.practice, id, 0, at);
  assert.equal(row().correct, 3);
  assert.equal(row().firstCorrect, 1);
  assert.equal(row().skipped, 0);
  assert.deepEqual(row().missed, []);
  assert.equal(row().completed, 0);
  assert.equal(row().recallCount, 0);
  finishLesson(p, 1, at, "2026-12-29");
  assert.equal(row().recallCount, 0);
  assert.equal(row().assessed, 0);
  assert.equal(practicalResult(p.practice, 7), undefined);
  assert.deepEqual(restore(p), p);
});

test("all weeks, subject groups and projects have assessments with distinct evidence", () => {
  for (let day = 7; day <=119; day += 7) assert.ok(labs[day]);
  assert.deepEqual(Object.keys(demos).map(Number), projects.map(p => p.day));
  for (const subject of subjects) {
    assert.ok(subject.drills.length, subject.name);
    for (const day of subject.drills) {
      assert.ok(day >= subject.start && day <= subject.end);
      const demo = demos[day];
      if (demo) {
        assert.equal(demo.rubric.length, 3);
        assert.equal(new Set(demo.prompts).size, 3);
        assert.ok(demo.demo && demo.failure && demo.priority);
      } else {
        const lab = labs[day];
        assert.ok(lab.task && lab.check && lab.explanation && Number.isInteger(lab.answer));
      }
    }
  }
});

test("numerical checks and all rubric items are required for a demonstrated lab", () => {
  const p = initial();
  for (const [day, lab] of Object.entries(labs)) {
    p.practice.labs[day] = { ...proof, answer: lab.answer + 1 };
    assert.equal(practicalResult(p.practice, day), false);
    p.practice.labs[day] = { ...proof, answer: lab.answer, checks: [true, false, true] };
    assert.equal(practicalResult(p.practice, day), false);
    p.practice.labs[day].checks[1] = true;
    assert.equal(practicalResult(p.practice, day), true);
  }
  assert.deepEqual(restore(p), p);
  assert.equal(evidenceFor(p, subjects[5]).passed, 1);
});

test("project failure and interview ratings remain independent from project completion", () => {
  const p = initial();
  p.projects[0].checks.fill(true);
  p.projects[0].done = true;
  const practice = p.practice;
  const round = [true, false, true];
  practice.interviews[20] = { rounds: [round, round, round], at };
  assert.equal(practicalResult(practice, 20), undefined);
  practice.projects[20] = { ...proof, checks: [true, false, true] };
  assert.equal(practicalResult(practice, 20), false);
  assert.deepEqual(evidenceFor(p, subjects[2]).failed, [20]);
  assert.equal(priority(practice, 20), demos[20].priority);
  practice.projects[20] = proof;
  assert.match(priority(practice, 20), /baseline/);
  practice.interviews[20].rounds = Array(3).fill(proof.checks);
  assert.match(priority(practice, 20), /README/);
  practice.portfolio[20] = portfolio.map(() => true);
  assert.match(priority(practice, 20), /peer/);
  assert.deepEqual(restore(p), p);
  assert.equal(p.projects[0].done, true);
});

test("a restored card completes its local-date schedule without changing quiz or practical evidence", () => {
  const before = initial();
  finishLesson(before, 1, at, "2026-12-29");
  recordAnswer(before.practice, "1", 1, at);
  before.practice.labs[7] = {...proof, answer: 2};
  let p = restore(before);
  for (const offset of [1, 3, 7, 14, 30, 60]) {
    const when = new Date(2026, 11, 28 + offset, 12);
    for (const card of Object.values(p.reviews)) {
      assert.equal(card.due, when.toLocaleDateString("sv-SE"));
      Object.assign(card, nextReview(card.step, "Good", when));
      card.history.push({rating:"Good", at:when.toISOString()});
    }
    p = restore(p);
  }
  assert.equal(p.reviews["1-0"].history.length, 6);
  assert.equal(evidenceFor(p, subjects[0]).recallGood, 2);
  assert.deepEqual(p.practice, before.practice);
});

test("reject malformed attempts, invalid day or project IDs and empty evidence on restore", () => {
  const entry = {first:0, latest:0, attempts:1, at};
  for (const bad of [
    {quiz: {1: {...entry, latest:3}}}, {quiz: {"1q": entry}},
    {quiz: {1:{...entry, attempts:0}}}, {labs: {2: {...proof, answer:1}}},
    {projects: {1: proof}}, {projects: {20: {...proof, observation:"   "}}},
    {projects: {20: {...proof, checks:[true]}}},
    {interviews:{20:{at, rounds:Array(4).fill(proof.checks)}}},
    {portfolio:{20:[true]}},
  ]) {
    const p = initial();
    Object.assign(p.practice,bad);
    assert.equal(progressSchema.safeParse(p).success, false);
  }
});
