import type { Progress } from "./progress";
import { labs, demos, portfolio } from "../data/drills";
import { groups } from "../data/topics";
import { quiz } from "../data/quiz";

export type Rubric = [boolean, boolean, boolean];
export type Practice = Progress["practice"];

export function recordAnswer(p: Practice, id: string, choice: number | null, at: string) {
  const prior = p.quiz[id];
  p.quiz[id] = {
    first: prior ? prior.first : choice,
    latest: choice,
    attempts: (prior?.attempts ?? 0) + 1,
    at,
  };
}

// Choices are stored by their original index. Rotate their display on retries.
export function choiceOrder(id: string, attempts: number) {
  const offset = (id.charCodeAt(id.length - 1) + attempts) % 3;
  return [offset, (offset + 1) % 3, (offset + 2) % 3];
}

export function questionDay(id: string) {
  return parseInt(id, 10);
}

export function practicalResult(p: Practice, day: number) {
  const lab = p.labs[day];
  if (lab) return lab.answer === labs[day].answer && lab.checks.every(Boolean);
  return p.projects[day]?.checks.every(Boolean);
}

export const subjects = groups.map(({ start, name }, index) => {
  const end = (groups[index + 1]?.start ?? 121) - 1;
  const inside = (day: number) => day >= start && day <= end;
  return {
    start, end, name,
    questions: Object.keys(quiz).filter(id => inside(questionDay(id))),
    drills: [...Object.keys(labs), ...Object.keys(demos)].map(Number).filter(inside).sort((a,b) => a-b),
  };
});

export function evidenceFor(p: Progress, subject: (typeof subjects)[number]) {
  const { start, end, questions, drills } = subject;
  const inside = (day: number) => day >= start && day <= end;
  const completed = Object.keys(p.completed).filter(id => inside(Number(id))).length;
  const recalled = Object.entries(p.reviews).filter(([id, card]) =>
    inside(questionDay(id)) && card.history.length > 0);
  const weak = recalled.filter(([, card]) => {
    const last = card.history.at(-1)?.rating;
    return last === "Hard" || last === "Again";
  });
  const tried = questions.filter(id => p.practice.quiz[id]);
  const skipped = tried.filter(id => p.practice.quiz[id].latest === null);
  const missed = tried.filter(id => p.practice.quiz[id].latest !== 0);
  const assessed = drills.filter(day => practicalResult(p.practice, day) !== undefined);
  const failed = assessed.filter(day => !practicalResult(p.practice, day));
  return {
    completed,
    recallCount: recalled.length,
    recallGood: recalled.length - weak.length,
    weakDay: weak.length ? questionDay(weak[0][0]) : undefined,
    quizCount: tried.length - skipped.length,
    correct: tried.length - missed.length,
    firstCorrect: tried.filter(id => p.practice.quiz[id].first === 0).length,
    skipped: skipped.length,
    missed,
    assessed: assessed.length,
    passed: assessed.length - failed.length,
    failed,
  };
}

export function priority(p: Practice, day: number) {
  const rounds = p.interviews[day]?.rounds ?? [];
  if (practicalResult(p, day) === false) return demos[day].priority;
  if (rounds.length < 3) return "Finish the three interview prompts and assess each answer.";
  const scores = [0, 1, 2].map(i => rounds.filter(round => round[i]).length);
  const lowest = Math.min(...scores);
  if (lowest < 3) return [
    "Rehearse your decision in one sentence before giving background.",
    "Repeat the measured result with a baseline, units and sample size.",
    "Name one cost of your design and a constraint that would change it.",
  ][scores.indexOf(lowest)];
  if (practicalResult(p, day) === undefined) return demos[day].priority;
  const missing = portfolio.findIndex((_, i) => !p.portfolio[day]?.[i]);
  if (missing >= 0) return "Add to your portfolio · " + portfolio[missing];
  return "Ask a peer to reproduce your demo and challenge one design choice.";
}
