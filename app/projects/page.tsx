"use client";

import Link from "next/link";
import { Milestone } from "@/components/learning/milestone";
import { useProgress } from "@/components/learning/store";
import { Meter } from "@/components/learning/shared";
import { projects } from "@/data/projects";

export default function Projects() {
  const { p } = useProgress();
  const completed = p.projects.filter((project) => project.done).length;

  return (
    <div className="stack">
      <div>
        <h1>Projects</h1>
        <p className="sub mt-2 max-w-2xl">
          Six applications that grow with the course. Build each one when you
          reach its roadmap day, check off the requirements, and use the
          acceptance test to decide when it is complete.
        </p>
      </div>

      <section className="panel stack" aria-label="Project progress">
        <div className="row">
          <h2>Project progress</h2>
          <span className="font-semibold">{completed} of {projects.length} complete</span>
        </div>
        <Meter n={completed} total={projects.length} />
        <p className="sub">Use sample data while building. Save your repository link with each project.</p>
      </section>

      <nav aria-label="Jump to a project" className="flex flex-wrap gap-2">
        {projects.map((project, index) => (
          <a className="secondary" href={`#project-${index + 1}`} key={project.day}>
            {index + 1}. {project.title}
          </a>
        ))}
      </nav>

      {projects.map((project, index) => (
        <div id={`project-${index + 1}`} className="scroll-mt-6" key={project.day}>
          <Milestone day={project.day} />
        </div>
      ))}

      <Link href="/roadmap?projects=1" className="link justify-self-start">
        See the project days in the roadmap →
      </Link>
    </div>
  );
}
