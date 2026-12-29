import { z } from "zod";
import { quiz } from "../data/quiz";
import { demos, labs, portfolio } from "../data/drills";
import { ratings } from "./schedule";
import { steps } from "./study";
import { projects } from "../data/projects";
const day = z.int().min(1).max(120);
const dayKey = z.string().regex(/^(?:[1-9]|[1-9]\d|1[01]\d|120)$/);
const stamp = z.iso.datetime();
const unique = (a: unknown[]) => a.length === new Set(a).size;
const legacySchema = z
  .strictObject({
    version: z.literal(1),
    completed: z.record(z.string().regex(/^[1-7]$/), stamp),
    last: day.max(7).optional(),
    saved: z.array(day).refine(unique),
    notes: z.record(
      dayKey,
      z.strictObject({ text: z.string(), at: stamp }),
    ),
    reviews: z.record(
      z.string().regex(/^[1-7]-[01]$/),
      z.strictObject({
        step: z.int().min(0).max(5),
        due: z.iso.date(),
        history: z.array(
          z.strictObject({ at: stamp, rating: z.enum(ratings) }),
        ),
      }),
    ),
    sessions: z.record(z.iso.date(), z.int().nonnegative()),
    projects: z
      .array(
        z.strictObject({
          checks: z.array(z.boolean()),
          url: z.string(),
          done: z.boolean(),
        }),
      )
      .length(projects.length)
      .refine((list) =>
        list.every(
          (p, i) =>
            p.checks.length === projects[i]?.tasks.length &&
            (!p.done || p.checks.every(Boolean)),
        ),
      ),
    target: z.int().min(1).max(480),
    start: z.union([z.literal(""), z.iso.date()]),
    level: z.enum(["Beginner", "Developer"]),
  })
  .refine(
    (p) =>
      Object.keys(p.reviews).length === Object.keys(p.completed).length * 2 &&
      Object.keys(p.reviews).every((k) => !!p.completed[k.split("-")[0]]),
  );

const rubric = z.tuple([z.boolean(), z.boolean(), z.boolean()]);
const choice = z.int().min(0).max(2).nullable();
const projectKey = dayKey.refine(key => Object.hasOwn(demos, key));
const evidence = z.strictObject({
  at: stamp,
  observation: z.string().trim().min(1).max(1200),
  checks: rubric,
});
const practiceSchema = z.strictObject({
  quiz: z.record(z.string().refine(key => Object.hasOwn(quiz, key)), z.strictObject({
    first: choice,
    latest: choice,
    attempts: z.int().positive(),
    at: stamp,
  }).refine(item => item.attempts > 1 || item.first === item.latest)),
  labs: z.record(dayKey.refine(key => Object.hasOwn(labs, key)), evidence.extend({
    answer: z.int().nonnegative(),
  })),
  projects: z.record(projectKey, evidence),
  interviews: z.record(projectKey, z.strictObject({
    rounds: z.array(rubric).min(1).max(3),
    at: stamp,
  })),
  portfolio: z.record(projectKey, z.array(z.boolean()).length(portfolio.length)),
});

function emptyPractice(): z.infer<typeof practiceSchema> {
  return { quiz: {}, labs: {}, projects: {}, interviews: {}, portfolio: {} };
}

const studyStep = z.int().min(0).max(steps.length - 1);
const current = z
  .strictObject({
    ...legacySchema.shape,
    version: z.literal(2),
    skipPython: z.boolean(),
    practice: practiceSchema.default(emptyPractice),
    originalFirstDay: z.boolean(),
    completed: z.record(dayKey, stamp),
    study: z.record(dayKey, z.strictObject({
      current: studyStep,
      done: z.array(studyStep).refine(unique),
    })).default({}),
    last: day.optional(),
    reviews: z.record(
      z.string().regex(/^(?:[1-9]|[1-9][0-9]|1[01][0-9]|120)-[01]$/),
      legacySchema.shape.reviews.valueType,
    ),
  })
  .refine(
    (p) =>
      Object.keys(p.reviews).length === Object.keys(p.completed).length * 2 &&
      Object.keys(p.reviews).every((k) => !!p.completed[k.split("-")[0]]),
  );
export const progressSchema = z.union([
  current,
  legacySchema
    .transform((old): z.input<typeof current> => {
      const moved: Record<number, number> = {
        4: 8,
        5: 9,
        6: 10,
        8: 11,
        9: 12,
        10: 11,
        11: 12,
        12: 13,
        13: 14,
        31: 37,
        32: 38,
        33: 39,
        34: 36,
        35: 39,
        37: 31,
        38: 32,
        39: 33,
        40: 34,
        100: 99,
        102: 102,
      };
      const map = (id: number) => moved[id] ?? id;
      const remap = <T>(items: Record<string, T>) =>
        Object.fromEntries(
          Object.entries(items).map(([key, v]) => {
            const [id, ...rest] = key.split("-");
            return [[map(+id), ...rest].join("-"), v];
          }),
        );
      // Multiple former outlines can now share one topic. Keep both notes.
      const notes: typeof old.notes = {};
      for (const [id, note] of Object.entries(old.notes)) {
        const target = map(+id);
        const prior = notes[target];
        notes[target] = prior
          ? {
              at: prior.at > note.at ? prior.at : note.at,
              text: prior.text + "\n\nEarlier Day " + id + "\n" + note.text,
            }
          : note;
      }
      return {
        ...old,
        version: 2 as const,
        skipPython: false,
        originalFirstDay: !!old.completed[1],
        completed: remap(old.completed),
        last: old.last && map(old.last),
        saved: [...new Set(old.saved.map(map))],
        notes,
        reviews: remap(old.reviews),
      };
    })
    .pipe(current),
]);
export type Progress = z.infer<typeof progressSchema>;
export function initial(): Progress {
  return {
    version: 2,
    skipPython: false,
    originalFirstDay: false,
    completed: {},
    study: {},
    practice: emptyPractice(),
    saved: [],
    notes: {},
    reviews: {},
    sessions: {},
    projects: projects.map((p) => ({
      checks: p.tasks.map(() => false),
      url: "",
      done: false,
    })),
    target: 60,
    start: "",
    level: "Beginner",
  };
}
export const backupSchema = z.strictObject({
  theme: z.enum(["system", "light", "dark"]),
  progress: progressSchema,
});
