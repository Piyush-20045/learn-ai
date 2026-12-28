import { Check } from "lucide-react";
import type { Lesson } from "@/data/course";
import type { Progress } from "@/lib/progress";
import { steps, stepMinutes } from "@/lib/study";

export function SessionSteps({
  lesson, progress, onSelect,
}: {
  lesson: Lesson;
  progress: Progress;
  onSelect?: (index: number) => void;
}) {
  const position = progress.study[lesson.day];
  const current = position?.current ?? 0;
  return (
    <ol aria-label="Study steps" className={onSelect ? "grid grid-cols-3 gap-1 lg:grid-cols-1" : "grid gap-1"}>
      {steps.map(({ name }, i) => {
        const active = current === i;
        const done = progress.completed[lesson.day] || position?.done.includes(i);
        const style = `flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium ${
          active ? "bg-accent text-primary" : "text-muted-foreground"
        }`;
        const label = (
          <>
            <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs tabular-nums ${
              active ? "bg-primary text-primary-foreground" : done ? "mint" : "border bg-card"
            }`}>
              {done ? <><Check size={14} /><span className="sr-only">Done</span></> : i + 1}
            </span>
            {name}
            <span className={`ml-auto text-xs font-normal tabular-nums ${onSelect ? "hidden lg:block" : ""}`}>
              {stepMinutes(lesson, i)} min
            </span>
          </>
        );
        return (
          <li key={name}>
            {onSelect ? (
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={active ? "step" : undefined}
                className={style + " hover:bg-accent hover:text-primary max-lg:justify-center max-lg:gap-1 max-lg:px-1 max-lg:text-xs"}
              >
                {label}
              </button>
            ) : (
              <div aria-current={active ? "step" : undefined} className={style}>{label}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
