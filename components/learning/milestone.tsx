"use client";
import { projects } from "@/data/projects";
import { useProgress, update } from "@/components/learning/store";
import { Meter } from "@/components/learning/shared";
import { href } from "@/data/course";
import Link from "next/link";
export function Milestone({ day }: { day: number }) {
  const { p } = useProgress();
  const i = projects.findIndex((item) => item.day === day);
  if (i < 0) return null;
  const project = projects[i];
  const state = p.projects[i],
    count = state.checks.filter(Boolean).length;
  return (
    <section key={project.day} className="panel stack">
      <div className="row">
        <Link className="link" href={href(project.day)}>
          Day {project.day} ↗
        </Link>
        <span className="pill">
          {state.done ? "Completed" : count + " / " + state.checks.length}
        </span>
      </div>
      <h2>
        {i + 1}. {project.title}
      </h2>
      <p className="sub">{project.outcome}</p>
      <div className="flex flex-wrap gap-2" aria-label="Skills practiced">
        {project.skills.map((skill) => (
          <span className="pill" key={skill}>{skill}</span>
        ))}
      </div>
      <Meter n={count} total={state.checks.length} />
      <h3>Build requirements</h3>
      {project.tasks.map((t, j) => (
        <label key={t} className="flex items-center gap-3">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={state.checks[j]}
            onChange={(e) =>
              update((d) => {
                d.projects[i].checks[j] = e.target.checked;
                d.projects[i].done = false;
              })
            }
          />
          {t}
        </label>
      ))}
      <div>
        <h3>Acceptance test</h3>
        <p className="sub">{project.test}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link className="secondary" href={`/practice?project=${day}`}>Demo & failure drill →</Link>
        <Link className="secondary" href={`/practice?interview=${day}`}>Mock interview →</Link>
      </div>
      <label className="grid gap-2">
        GitHub repository (optional)
        <input
          type="url"
          placeholder="https://github.com/owner/project"
          value={state.url}
          onChange={(e) =>
            update((d) => {
              d.projects[i].url = e.target.value;
            })
          }
        />
      </label>
      <button
        className="secondary"
        disabled={count !== state.checks.length}
        onClick={() =>
          update((d) => {
            d.projects[i].done = !state.done;
          })
        }
      >
        {state.done
          ? "Reopen project"
          : "Acceptance test passed · Complete project"}
      </button>
    </section>
  );
}
