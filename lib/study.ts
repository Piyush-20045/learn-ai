import type { Lesson } from "../data/course";
import type { Progress } from "./progress";

export const weeklyGoals = [
  "Build a Python program that routes support tickets.",
  "Understand how a model turns a request into a prediction and where it can go wrong.",
  "Turn a prompt into a classifier you can test after every change.",
  "Keep a chat usable when a response arrives slowly or stops halfway.",
  "Finish your chatbot and find relevant answers even when the wording changes.",
  "Choose and measure a local search setup that fits your hardware.",
  "Find the right passages without losing context or crossing access boundaries.",
  "Build answers that readers can trace back to their sources.",
  "Check your document assistant and control which tools it can call.",
  "Route requests to the right tool and handle failed calls.",
  "Keep track of workflow state and expose tools through MCP.",
  "Build an agent that can pause for approval and resume safely.",
  "Measure how well your agent recovers when an action fails.",
  "Decide whether a model change is safe to release.",
  "Serve requests within privacy, cost and latency limits.",
  "Plan a deployment you can monitor, test and roll back.",
  "Ship a capstone that someone else can run and evaluate.",
  "Defend your design decisions in a technical interview.",
];

export const steps = [
  { name: "Prepare", title: "Review prerequisites", minutes: 5 },
  { name: "Learn", title: "Explore the concept", minutes: 10 },
  { name: "Build", title: "Try it yourself", minutes: 0 },
  { name: "Test", title: "Test a failure", minutes: 10 },
  { name: "Explain", title: "Explain your result", minutes: 10 },
  { name: "Reflect", title: "Save a takeaway", minutes: 5 },
];

const fixedMinutes = steps.reduce((total, step) => total + step.minutes, 0);

export function stepMinutes(lesson: Lesson, index: number) {
  return steps[index].minutes || lesson.minutes - fixedMinutes;
}

export function selectStep(p: Progress, day: number, index: number, finished?: number) {
  const position = p.study[day] ??= { current: 0, done: [] };
  position.current = index;
  if (finished !== undefined && !position.done.includes(finished)) {
    position.done.push(finished);
  }
  if (!p.completed[day]) p.last = day;
}

export function finishLesson(p: Progress, day: number, at: string, due: string) {
  if (p.completed[day]) return;
  p.completed[day] = at;
  if (p.last === day) delete p.last;
  for (const slot of [0, 1]) {
    p.reviews[`${day}-${slot}`] = { due, step: 0, history: [] };
  }
}

export function nextLesson(lessons: Lesson[], p: Progress) {
  const pending = lessons.filter(l => !p.completed[l.day] && (!p.skipPython || l.day > 7));
  return pending.find(l => l.day === p.last)
    ?? pending.find(l => p.study[l.day])
    ?? pending[0];
}

export function stepLabel(p: Progress, day: number) {
  const position = p.study[day];
  if (!position || p.completed[day]) return;
  return `Step ${position.current + 1} of ${steps.length} · ${steps[position.current].name}`;
}

export function sessionPlan(lesson: Lesson, p: Progress, today: string) {
  const position = p.study[lesson.day];
  const current = position?.current ?? 0;
  const available = p.target - Math.floor((p.sessions[today] ?? 0) / 60);
  if (available <= 0) return "Daily goal reached. Continue at your own pace.";

  let remaining = available;
  for (let i = current; i < steps.length; i++) {
    const minutes = stepMinutes(lesson, i);
    if (remaining < minutes) {
      if (!remaining) return `Plan for ${available} min today. Pause before ${steps[i].name}.`;
      if (i === current) return `Spend ${remaining} min on ${steps[i].name}, then pause.`;
      return `Plan for ${available} min today, including ${remaining} min on ${steps[i].name}.`;
    }
    remaining -= minutes;
  }
  return `About ${available - remaining} min left in this lesson.`;
}
