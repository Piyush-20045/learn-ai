"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ChevronDown, Copy, Maximize2 } from "lucide-react";
import { type Lesson, href, months } from "@/data/course";
import { Checkpoint } from "./checkpoint";
import { questionsFor } from "@/data/questions";
import { discoveries } from "@/data/discoveries";
import { labs } from "@/data/labs";
import { dateKey } from "@/lib/schedule";
import { update, useProgress } from "./store";
import { Save, Note } from "./shared";

function useSession(day: number) {
  useEffect(() => {
    update((d) => {
      if (!d.completed[day]) d.last = day;
    });
    let start = Date.now(),
      lastAction = start;
    const active = () => {
      if (Date.now() - lastAction > 300000) flush();
      lastAction = Date.now();
    };
    function flush() {
      const now = Date.now(),
        seconds = Math.floor(
          (Math.min(now, lastAction + 300000) - start) / 1000,
        );
      if (seconds > 0 && start > 0)
        update((d) => {
          const key = dateKey();
          d.sessions[key] = (d.sessions[key] || 0) + seconds;
        });
      start = document.hidden ? 0 : now;
    }
    function visible() {
      flush();
      if (!document.hidden) active();
    }
    if (document.hidden) start = 0;
    const id = setInterval(flush, 15000);
    document.addEventListener("visibilitychange", visible);
    window.addEventListener("pagehide", flush);
    const events = ["keydown", "pointerdown", "scroll"];
    events.forEach((e) => window.addEventListener(e, active));
    return () => {
      clearInterval(id);
      flush();
      document.removeEventListener("visibilitychange", visible);
      window.removeEventListener("pagehide", flush);
      events.forEach((e) => window.removeEventListener(e, active));
    };
  }, [day]);
}

export function Reader({
  lesson: l,
  children,
}: {
  lesson: Lesson;
  children: React.ReactNode;
}) {
  const { day } = l,
    lab = labs[day - 1];
  const { p } = useProgress();
  const challenge = discoveries.find(item => item.day === day);
  const lineCount = lab?.code.split("\n").length ?? 0;
  const [codeOpen, setCodeOpen] = useState(lineCount <= 12);
  const [focus, toggle] = useState(false),
    [copy, status] = useState("Copy");
  useSession(day);
  function complete() {
    update((d) => {
      if (d.completed[day]) return;
      d.completed[day] = new Date().toISOString();
      questionsFor(day).forEach((_, i) => {
        d.reviews[day + "-" + i] = {
          due: dateKey(new Date(), 1),
          step: 0,
          history: [],
        };
      });
    });
  }
  return (
    <article className={"stack mx-auto max-w-3xl " + (focus ? "focused" : "")}>
      <div className="row">
        <Link className="link" href="/roadmap">
          ← Roadmap
        </Link>
        <div className="flex gap-2">
          <Save day={day} />
          <button
            className="secondary"
            aria-pressed={focus}
            onClick={() => toggle(!focus)}
          >
            <Maximize2 size={16} />
            {focus ? "Exit focus" : "Focus mode"}
          </button>
        </div>
      </div>
      <div>
        <span className="label">
          Month {l.month} · {months[l.month - 1]} · Week {l.week}
        </span>
        <h1 className="my-3">
          Day {day} · {l.title}
        </h1>
        <p className="sub">
          {l.category} · {l.minutes} min · {l.difficulty} · {l.status}
        </p>
      </div>
      <section className="panel stack">
        <h2>{lab ? "Learning objectives" : "Self-study plan"}</h2>
        <p>
          <strong>Task · </strong>
          {l.task}
        </p>
        <p>
          <strong>Success check · </strong>
          {l.check}
        </p>
        {l.review && (
          <p>
            <strong>
              Mock interview · Close your notes. In ten minutes, explain your
              reasoning aloud, show a failure and defend one tradeoff.{" "}
            </strong>
            {l.review}
          </p>
        )}
        {day > 1 && !(day === 8 && p.skipPython) && (
          <Link className="link" href={href(day - 1)}>
            Recommended first · Day {day - 1}
          </Link>
        )}
        <a className="link" href={l.url} target="_blank" rel="noreferrer">
          Reference · {l.source} ↗
        </a>
      </section>
      {lab && (
        <details className="panel">
          <summary className="link">Open guided lesson and Python lab</summary>
          <div className="stack mt-4">
          <p className="sub">
            10 min to read · 15 min to trace the example · {l.minutes - 40} min to build and
            verify · 15 min for recall and interview practice
          </p>
          <div className="lesson stack">{children}</div>
          <section className="min-w-0 overflow-hidden rounded-xl bg-neutral-950 text-white dark:border">
            <div className="row px-3 py-1 text-sm sm:px-4">
              <span>
                Python 3
                <span className="hidden text-neutral-400 sm:inline"> · {lineCount} lines</span>
              </span>
              <button
                type="button"
                className="ml-auto flex items-center gap-1 py-2 hover:underline"
                aria-expanded={codeOpen}
                aria-controls={`code-${day}`}
                onClick={() => setCodeOpen(!codeOpen)}
              >
                <ChevronDown size={16} className={codeOpen ? "rotate-180" : ""} />
                {codeOpen ? "Hide code" : "Show code"}
              </button>
              <button
                className="flex items-center gap-1 py-2 hover:underline"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(lab.code);
                    status("Copied");
                  } catch {
                    setCodeOpen(true);
                    status("Select code to copy");
                  }
                }}
              >
                <Copy size={16} />
                {copy}
              </button>
            </div>
            <pre
              id={`code-${day}`}
              hidden={!codeOpen}
              className="overflow-auto border-t border-neutral-800 p-5 text-sm leading-6"
            >
              <code>{lab.code}</code>
            </pre>
          </section>
          <section className="panel stack">
            <h2>Practice · {p.level}</h2>
            <p>{lab.exercise}</p>
            <details open={p.level === "Developer"}>
              <summary className="font-semibold">Developer challenge</summary>
              <p className="mt-2">{lab.stretch}</p>
            </details>
            <h3>Verify your solution</h3>
            <p>
              Save as router.py and run <code>python3 router.py</code> (Windows{" "}
              <code>py router.py</code>) after each change. {lab.verify}
            </p>
          </section>
          </div>
        </details>
      )}
      {challenge && (
        <section id="challenge" className="panel stack scroll-mt-24 border-primary/20">
          <div>
            <p className="label">Optional challenge · 2 min</p>
            <h2>{challenge.topic}</h2>
          </div>
          <p>{challenge.task}</p>
          <details>
            <summary className="font-medium">Compare your answer</summary>
            <p className="mt-3">{challenge.check}</p>
          </details>
          <a className="link" href={`https://arxiv.org/abs/${challenge.paper}`} target="_blank" rel="noreferrer">
            Read the research ↗
          </a>
        </section>
      )}
      <Checkpoint lesson={l} />
      <section className="panel stack">
        <h2>Personal notes</h2>
        <Note day={day} />
      </section>
      {p.completed[day] ? (
          <p role="status" className="pill">
            Completed · {new Date(p.completed[day]).toLocaleDateString()} ·
            Reviews scheduled
          </p>
        ) : (
          <button className="btn" onClick={complete}>
            Complete lesson
          </button>
        )}
      <div className="row">
        {day > 1 && !(day === 8 && p.skipPython) && (
          <Link className="secondary" href={href(day - 1)}>
            ← Previous
          </Link>
        )}
        {day < 120 && (
          <Link className="secondary ml-auto" href={href(day + 1)}>
            Day {day + 1} →
          </Link>
        )}
      </div>
    </article>
  );
}
