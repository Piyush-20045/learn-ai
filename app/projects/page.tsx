"use client";
import { projects } from "@/data/projects";
import { useProgress, update } from "@/components/learning/store";
import { Meter } from "@/components/learning/shared";
import { href } from "@/data/course";
import Link from "next/link";
export default function Projects() {
  const { p } = useProgress();
  return (
    <div className="stack">
      <h1>Projects</h1>
      <p className="sub">
        {p.projects.filter((x) => x.done).length} of 6 complete · Use synthetic
        tickets and keep credentials out of repositories.
      </p>
      {projects.map((project, i) => {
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
            <Meter n={count} total={state.checks.length} />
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
      })}
    </div>
  );
}
