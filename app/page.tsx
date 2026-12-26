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
import { projects } from "@/data/projects";
import { dateKey } from "@/lib/schedule";
import { useProgress, update } from "@/components/learning/store";
import { Meter } from "@/components/learning/shared";
import { useToday, weak } from "@/components/learning/revision";
export default function Dashboard() {
  const { p } = useProgress(),
    day = useToday();
  const available = lessons.filter(
    (l) => l.status === "Published" && (!p.skipPython || l.day > 7),
  );
  const pending = available.filter((l) => !p.completed[l.day]);
  const next = pending.find((l) => l.day === p.last) ?? pending[0];
  const done = Object.keys(p.completed).length;
  const needsPractice = Object.values(p.reviews).filter(weak).length;
  const due = Object.entries(p.reviews).filter(([, r]) => r.due <= day);
  const index = p.projects.findIndex((v) => !v.done);
  const current = projects[index];
  const recent = Object.entries(p.notes)
    .sort((a, b) => b[1].at.localeCompare(a[1].at))
    .slice(0, 3);
  const seconds = p.sessions[day] || 0;
  const percent = Math.round((done / 120) * 100);
  return (
    <div className="stack">
      <div className="row">
        <h1>Your learning dashboard.</h1>
        <span className="sub flex items-center gap-2">
          <Clock3 size={16} />
          {Math.floor(seconds / 60)} / {p.target} min today
        </span>
      </div>
      <div className="panel grid items-center gap-6 lg:grid-cols-[1fr_2fr]">
        <div className="flex items-center gap-4 lg:flex-col lg:border-r lg:pr-6">
          <div
            className="grid size-28 shrink-0 place-items-center rounded-full p-2"
            style={{
              background: `conic-gradient(var(--primary) ${percent}%,var(--border) 0)`,
            }}
          >
            <div className="grid size-full place-items-center rounded-full bg-card text-3xl font-semibold">
              {percent}%
            </div>
          </div>
          <div>
            <h2 className="label">Course progress</h2>
            <p className="mt-1 font-medium">{done} of 120 lessons</p>
          </div>
        </div>
        <div className="grid gap-3">
          {next ? (
            <div className="grid justify-items-start gap-3">
              <div className="flex items-center gap-2">
                <span className="pill">Day {next.day}</span>
                <span className="sub">
                  {next.minutes} min · {next.difficulty}
                </span>
              </div>
              <h2 className="text-2xl">{next.title}</h2>
              <p className="sub">
                {next.task}.{" "}
                {done === 0 &&
                  "Start here, then mark the lesson complete to schedule your first review."}
              </p>
              <Link className="btn" href={href(next.day)}>
                {p.last || done ? "Continue learning" : "Start learning"}{" "}
                <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div>
              <h2>Ready to build your offline FAQ helper</h2>
              <p className="sub">
                You’ve finished the published lessons on your path. Day 36
                onward has self-study tasks on the roadmap.
              </p>
              <Link className="link" href={href(36)}>
                Explore Day 36 →
              </Link>
            </div>
          )}
          {Object.keys(p.completed).filter((n) => +n <= 7).length < 7 && (
            <button
              className="link justify-self-start text-left"
              onClick={() =>
                update((d) => {
                  d.skipPython = !d.skipPython;
                  delete d.last;
                })
              }
            >
              {p.skipPython
                ? "Include Python in my learning path"
                : "Already comfortable with Python? Skip to Day 8"}
            </button>
          )}
        </div>
      </div>
      {(due.length > 0 || needsPractice > 0) && (
        <Link href="/review" className="panel row">
          <h2 className="flex items-center gap-2">
            <Layers />
            {due.length} {due.length === 1 ? "question" : "questions"} due
          </h2>
          <span className="link">
            {needsPractice > 0 && needsPractice + " need practice · "}Open
            revision →
          </span>
        </Link>
      )}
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
        {months.map((name, i) => {
          const n = lessons.filter(
            (l) => l.month === i + 1 && p.completed[l.day],
          ).length;
          return (
            <Link
              key={name}
              className="grid items-center gap-2 hover:text-primary sm:grid-cols-[auto_1fr_23%_auto] sm:gap-4"
              href={"/roadmap#month-" + (i + 1)}
            >
              <span className="pill w-fit">Month {i + 1}</span>
              <span className="font-medium">{name}</span>
              <Meter n={n} total={30} />
              <span className="sub">{n} / 30</span>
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
