"use client";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock3,
  FolderKanban,
  Map,
  Layers,
  SquarePen,
} from "lucide-react";
import { lessons, months, href } from "@/data/course";
import { nextLesson, sessionPlan, stepLabel, weeklyGoals } from "@/lib/study";
import { SessionSteps } from "@/components/learning/session-steps";
import { projects } from "@/data/projects";
import { dateKey } from "@/lib/schedule";
import { useProgress, update } from "@/components/learning/store";
import { FactCard } from "@/components/learning/fact-card";
import { Meter } from "@/components/learning/shared";
import { useToday, weak } from "@/components/learning/revision";
export default function Dashboard() {
  const { p } = useProgress(),
    day = useToday();
  const next = nextLesson(lessons, p);
  const resume = next && stepLabel(p, next.day);
  const pythonComplete = lessons.slice(0, 7).every(l => p.completed[l.day]);
  const needsPractice = Object.values(p.reviews).filter(weak).length;
  const due = Object.entries(p.reviews).filter(([, r]) => r.due <= day);
  const index = p.projects.findIndex((v) => !v.done);
  const current = projects[index];
  const recent = Object.entries(p.notes)
    .sort((a, b) => b[1].at.localeCompare(a[1].at))
    .slice(0, 3);
  const seconds = p.sessions[day] || 0;
  const path = lessons.filter(l => !p.skipPython || l.day > 7);
  const finished = path.filter(l => p.completed[l.day]).length;
  return (
    <div className="stack">
      <div className="row">
        <h1>Today’s study session</h1>
        <Link className="link flex items-center gap-2" href="/settings">
          <Clock3 size={16} />
          {Math.floor(seconds / 60)} / {p.target} min today
        </Link>
      </div>
      <section className="panel grid gap-6 lg:grid-cols-[1fr_17rem]">
        <div className="grid content-center justify-items-start gap-4">
          {next ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="pill">Day {next.day}</span>
                <span className="sub">{next.minutes} min total · {next.difficulty}</span>
              </div>
              <h2 className="text-2xl leading-tight sm:text-3xl">{next.title}</h2>
              <p className="sub">Week {next.week} goal · {weeklyGoals[next.week - 1]}</p>
              <p>{next.task}.</p>
              <div>
                <h3 className="label mb-1">Success check</h3>
                <p>{next.check}.</p>
              </div>
              <p className="sub">{sessionPlan(next, p, day)}</p>
              <Link className="btn" href={href(next.day)}>
                {resume ? "Resume · " + resume : "Start learning"}
                <ArrowRight size={16} />
              </Link>
            </>
          ) : (
            <>
              <h2>You’ve finished your study path</h2>
              <p>Revisit your weakest concepts or practice presenting your capstone.</p>
              <Link className="btn" href="/review">Practice your recall →</Link>
            </>
          )}
          {(due.length > 0 || needsPractice > 0) && (
            <Link href="/review" className="link flex items-center gap-2">
              <Layers size={16} />
              Revision · {due.length} due today or overdue
              {needsPractice > 0 && " · " + needsPractice + " need practice"}
            </Link>
          )}
          {(!pythonComplete || p.skipPython) && (
            <button
              className="link text-left"
              onClick={() => update(d => {
                d.skipPython = !d.skipPython;
                delete d.last;
              })}
            >
              {p.skipPython
                ? "Include Python in my learning path"
                : "Already comfortable with Python? Skip to Day 8"}
            </button>
          )}
        </div>
        {next && (
          <div className="border-t pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
            <h3 className="label mb-2 px-3">Lesson plan</h3>
            <SessionSteps lesson={next} progress={p} />
          </div>
        )}
      </section>
      <FactCard today={day} />
      <section className="panel stack">
        <div className="row">
          <h2 className="flex items-center gap-2">
            <Map size={20} />
            Learning roadmap
          </h2>
          <Link className="link" href="/roadmap">
            All 120 days →
          </Link>
        </div>
        <div className="grid gap-2">
          <p className="sub">{finished} of {path.length} lessons complete on your path</p>
          <Meter n={finished} total={path.length} />
        </div>
        {months.map((name, i) => {
          const month = path.filter(l => l.month === i + 1);
          const n = month.filter(l => p.completed[l.day]).length;
          return (
            <Link
              key={name}
              className="grid items-center gap-2 hover:text-primary sm:grid-cols-[auto_1fr_23%_auto] sm:gap-4"
              href={"/roadmap#month-" + (i + 1)}
            >
              <span className="pill w-fit">Month {i + 1}</span>
              <span className="font-medium">{name}</span>
              <Meter n={n} total={month.length} />
              <span className="sub">{n} / {month.length}</span>
            </Link>
          );
        })}
      </section>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="panel stack">
          <h2>Learning activity</h2>
          <div className="grid grid-flow-col grid-rows-7 gap-1">
            {day &&
              Array.from({ length: 119 }, (_, i) => {
                const key = dateKey(new Date(day + "T12:00:00"), i - 118),
                  s = p.sessions[key] || 0;
                return (
                  <span
                    key={key}
                    role="img"
                    aria-label={key + " · " + s + " seconds"}
                    title={key + " · " + s + " seconds"}
                    className="h-3 rounded-xs"
                    style={{
                      background: s ? "var(--primary)" : "var(--border)",
                      opacity: s ? Math.min(1, 0.35 + s / (p.target * 60)) : 1,
                    }}
                  />
                );
              })}
          </div>
          <p className="sub">
            Last 17 weeks · {Object.keys(p.sessions).length} active days
            overall. Stronger color means more time spent studying.
          </p>
          {!!Object.keys(p.sessions).length && (
            <details>
              <summary className="link">Daily study time</summary>
              <ol className="max-h-48 overflow-auto pt-2">
                {Object.entries(p.sessions)
                  .sort(([a], [b]) => b.localeCompare(a))
                  .map(([date, time]) => (
                    <li className="row sub" key={date}>
                      <time>{date}</time>
                      <span>
                        {Math.floor(time / 60)} min {time % 60} sec
                      </span>
                    </li>
                  ))}
              </ol>
            </details>
          )}
        </section>
        <section className="panel stack">
          <h2 className="flex items-center gap-2">
            <FolderKanban size={20} />
            Project milestone
          </h2>
          {current ? (
            <>
              <span className="label">
                Project {index + 1} · Day {current.day}
              </span>
              <h3>{current.title}</h3>
              <p className="sub">
                {p.projects[index].checks.filter(Boolean).length} of{" "}
                {current.tasks.length} requirements met
              </p>
            </>
          ) : (
            <p>All six projects complete</p>
          )}
          <Link className="link" href="/projects">
            View projects →
          </Link>
        </section>
      </div>
      <section className="panel stack">
        <div className="row">
          <h2 className="flex items-center gap-2">
            <SquarePen size={18} />
            Recent notes
          </h2>
          <Link href="/roadmap?notes=1" className="link">
            View all →
          </Link>
        </div>
        {recent.length ? (
          recent.map(([id, n]) => (
            <Link className="truncate" key={id} href={href(+id)}>
              Day {id} · {n.text}
            </Link>
          ))
        ) : (
          <p className="sub">Save a note in any lesson to see it here.</p>
        )}
        <h3 className="flex items-center gap-2">
          <BookOpen size={17} />
          Bookmarks
        </h3>
        {p.saved.length ? (
          p.saved.slice(0, 4).map((n) => (
            <Link key={n} className="link" href={href(n)}>
              Day {n} · {lessons[n - 1].title}
            </Link>
          ))
        ) : (
          <p className="sub">Bookmark a topic to return to it later.</p>
        )}
      </section>
    </div>
  );
}
