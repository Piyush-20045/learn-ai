import { z } from "zod";
import { ratings } from "./schedule";
import { projects } from "../data/projects";
const day = z.int().min(1).max(120);
const stamp = z.iso.datetime();
const unique = (a: unknown[]) => a.length === new Set(a).size;
export const progressSchema = z
  .strictObject({
    version: z.literal(1),
    completed: z.record(z.string().regex(/^[1-7]$/), stamp),
    last: day.max(7).optional(),
    saved: z.array(day).refine(unique),
    notes: z.record(
      z.string().regex(/^(?:[1-9]|[1-9]\d|1[01]\d|120)$/),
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
      Object.keys(p.reviews).every((k) => !!p.completed[k[0]]),
  );
export type Progress = z.infer<typeof progressSchema>;
export function initial(): Progress {
  return {
    version: 1,
    completed: {},
    saved: [],
    notes: {},
    reviews: {},
    sessions: {},
    projects: projects.map((p) => ({
      checks: p.tasks.map(() => false),
      url: "",
      done: false,
    })),
    target: 30,
    start: "",
    level: "Beginner",
  };
}
export const backupSchema = z.strictObject({
  theme: z.enum(["system", "light", "dark"]),
  progress: progressSchema,
});
