"use client";
import { nextLesson, stepLabel } from "@/lib/study";
import { dateKey } from "@/lib/schedule";
import { Milestone } from "@/components/learning/milestone";
import { discoveries } from "@/data/discoveries";
import { projects } from "@/data/projects";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { lessons, months, href } from "@/data/course";
import { useProgress } from "@/components/learning/store";
import { Save } from "@/components/learning/shared";
import { useRouter, useSearchParams } from "next/navigation";
const challenges = new Map(discoveries.map(item => [item.day, item.topic]));

export default function Roadmap() {
  return (
    <Suspense fallback={<h1>Roadmap</h1>}>
      <Course key={useRouter().bfcacheId} />
    </Suspense>
  );
}
function Course() {
  const params = useSearchParams();
  const [search, set] = useState(""),
    [filter, choose] = useState(
      params.has("notes")
        ? "With notes"
        : params.has("projects")
          ? "Projects"
          : "All statuses",
    );
  const { p } = useProgress();
  const next = nextLesson(lessons, p);
  const requestedDay = Number(params.get("day"));
  useEffect(() => {
    if (requestedDay) document.getElementById(`day-${requestedDay}`)?.scrollIntoView();
  }, [requestedDay]);
  const matches = lessons.filter(
    (l) =>
      [
        "Day " + l.day,
        l.title,
        challenges.get(l.day),
        l.task,
        l.check,
        l.category,
        l.source,
        l.section,
        l.output,
        ...l.subtopics,
        p.notes[l.day]?.text,
        l.review,
        months[l.month - 1],
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (filter === "All statuses" ||
        filter === l.status ||
        (filter === "Mini challenges" && challenges.has(l.day)) ||
        (filter === "With notes" && p.notes[l.day]) ||
        (filter === "Projects" && projects.some((pr) => pr.day === l.day)) ||
        (filter === "Completed" && p.completed[l.day]) ||
        (filter === "Bookmarked" && p.saved.includes(l.day)) ||
        (filter === "To study" &&
          !p.completed[l.day] && (!p.skipPython || l.day > 7))),
  );
  return (
    <div className="stack">
      <h1>Roadmap</h1>
      <p className="sub">
        Pick a topic, build something small and practice explaining it.
        Every day includes a checkpoint. Guided days also include a Python lab.
      </p>
      <div className="row">
        <input
          type="search"
          aria-label="Search curriculum"
          placeholder="Search topics or lesson notes…"
          className="flex-1 basis-52"
          value={search}
          onChange={(e) => set(e.target.value)}
        />
        <select
          aria-label="Filter by status"
          value={filter}
          onChange={(e) => choose(e.target.value)}
        >
          {[
            "All statuses",
            "Guided",
            "To study",
            "Completed",
            "Self-study",
            "Mini challenges",
            "Bookmarked",
            "With notes",
            "Projects",
          ].map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>
      <span className="sub">{matches.length} of 120 days</span>
      {months.map((m, i) => {
        const list = matches.filter((l) => l.month === i + 1);
        return list.length ? (
          <section
            key={m}
            id={"month-" + (i + 1)}
            className="stack scroll-mt-6"
          >
            <div>
              <span className="label">
                Month {i + 1} · Days {i * 30 + 1}–{i * 30 + 30}
              </span>
              <h2>{m}</h2>
            </div>
            {[...new Set(list.map((l) => l.week))].map((w) => {
              const group = list.filter((l) => l.week === w);
              return (
                <details
                  key={w + search + filter}
                  className="panel"
                  open={
                    !!search ||
                    filter !== "All statuses" ||
                    group[0] === list[0] ||
                    group.some(l => l.day === (requestedDay || next?.day))
                  }
                >
                  <summary className="font-semibold">
                    Week {w}{" "}
                    <span className="sub ml-2">
                      {search || filter !== "All statuses"
                        ? group.length + " matching"
                        : "Days " + group[0].day + "–" + group.at(-1)?.day}
                    </span>
                  </summary>
                  {group.map((l) => (
                    <div key={l.id} id={`day-${l.day}`} className="scroll-mt-24 target:bg-accent">
                      <div className="mt-4 flex items-center gap-3 border-t pt-4">
                        <Link
                          className="min-w-0 flex-1 hover:text-primary"
                          href={href(l.day)}
                        >
                          <div className="sub">
                            Day {l.day} · {l.minutes} min ·{" "}
                            <span className="pill">{l.difficulty}</span>
                            {p.start &&
                              " · " +
                                dateKey(
                                  new Date(p.start + "T12:00:00"),
                                  l.day - 1,
                                )}
                          </div>
                          <h3 className="my-1">{l.title}</h3>
                          <p className="sub">{l.task}</p>
                          {p.study[l.day] && !p.completed[l.day] && (
                            <p className="mt-1 text-sm font-medium text-primary">{stepLabel(p, l.day)}</p>
                          )}
                          {challenges.has(l.day) && (
                            <p className="mt-1 text-sm text-primary">Mini challenge · {challenges.get(l.day)}</p>
                          )}
                          <span
                            className={
                              l.status === "Self-study" ? "sub" : "pill mt-2"
                            }
                          >
                            {p.completed[l.day] ? "✓ Completed" : l.status}
                          </span>
                        </Link>
                        <Save day={l.day} />
                      </div>
                      {projects.some((pr) => pr.day === l.day) && (
                        <details className="mt-3" open={filter === "Projects"}>
                          <summary className="link">
                            Project milestone ·{" "}
                            {projects.find((pr) => pr.day === l.day)?.title}
                          </summary>
                          <Milestone day={l.day} />
                        </details>
                      )}
                    </div>
                  ))}
                </details>
              );
            })}
          </section>
        ) : null;
      })}
    </div>
  );
}
