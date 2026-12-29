"use client";
import Link from "next/link";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { ChevronDown, Copy, Maximize2 } from "lucide-react";
import { type Lesson, href, lessons, months } from "@/data/course";
import { projects } from "@/data/projects";
import { finishLesson, selectStep, steps, stepMinutes } from "@/lib/study";
import { SessionSteps } from "./session-steps";
import { Milestone } from "./milestone";
import { BuildTools, Setup, WorkedExample } from "./fieldwork";
import { dailyQuiz } from "@/data/quiz";
import { labs as drills } from "@/data/drills";
import { Quiz } from "./quiz";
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
      if (!d.completed[day]) {
        d.last = day;
        d.study[day] ??= { current: 0, done: [] };
      }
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
  const [focus, toggle] = useState(false);
  useSession(day);
  useLayoutEffect(() => () => toggle(false), []);
  const current = p.study[day]?.current ?? 0;
  const completed = p.completed[day];
  const previous = day === 8 && p.skipPython ? undefined : lessons[day - 2];
  const prerequisites = l.prerequisites.map(id => lessons[Number(id) - 1])
    .filter(item => !p.skipPython || day <= 7 || item.day > 7);
  const recall = prerequisites.at(-1);
  const project = projects.find(item => item.day === day);
  const [concept, scenario] = questionsFor(day);
  const heading = useRef<HTMLHeadingElement>(null);
  const finalStep = current === steps.length - 1;

  function goTo(index: number, advance = false) {
    if (update(d => selectStep(d, day, index, advance ? current : undefined))) {
      requestAnimationFrame(() => {
        heading.current?.focus({ preventScroll: true });
        heading.current?.scrollIntoView({ block: "start" });
      });
    }
  }
  function complete() {
    const now = new Date();
    update(d => finishLesson(d, day, now.toISOString(), dateKey(now, 1)));
  }

  const reference = (
    <a className="link" href={l.url} target="_blank" rel="noreferrer">
      Read · {l.source} · {l.section} ↗
    </a>
  );
  const walkthrough = lab && (
    <details>
      <summary className="link">Optional walkthrough · {l.title}</summary>
      <div className="lesson stack mt-4">{children}</div>
    </details>
  );
  return (
    <article className={"stack " + (focus ? "focused" : "")}>
      <div className="row">
        <div className="flex gap-4">
          <Link className="link" href={`/topics#topic-${day}`}>← Topics</Link>
          <Link className="link" href={`/roadmap?day=${day}#day-${day}`}>Roadmap</Link>
        </div>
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
      <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="rounded-2xl border bg-card p-2 lg:col-start-2 lg:row-start-1 lg:p-4">
          <div className="row px-2 py-2">
            <h2 className="label">Lesson plan</h2>
            {completed && <span className="pill">Completed</span>}
          </div>
          <SessionSteps lesson={l} progress={p} onSelect={goTo} />
        </div>
        <section className="panel stack lg:col-start-1 lg:row-start-1">
          <div>
            <span className="label">
              Step {current + 1} of {steps.length} · {steps[current].name} · {stepMinutes(l, current)} min
            </span>
            <h2 ref={heading} tabIndex={-1} className="mt-1 scroll-mt-24">
              {steps[current].title}
            </h2>
          </div>
          {current === 0 && (
            <>
              <div className="flex flex-wrap gap-2">
                {l.subtopics.map(topic => <span key={topic} className="pill">{topic}</span>)}
              </div>
              <p><strong>Goal · </strong>{l.task}.</p>
              <p><strong>What to save · </strong>{l.output}</p>
              <p><strong>Success check · </strong>{l.check}.</p>
              <Setup day={day} />
              {recall ? (
                <div className="grid gap-3 border-t pt-4">
                  <h3 className="label">Prerequisites</h3>
                  {prerequisites.map(item => (
                    <Link key={item.day} className="link" href={href(item.day)}>
                      {p.completed[item.day] && "✓ "}Day {item.day} · {item.title}
                    </Link>
                  ))}
                  <p>Quick recall · {questionsFor(recall.day)[0][0]}</p>
                  <details>
                    <summary className="link">Check your recall</summary>
                    <p className="mt-2">{questionsFor(recall.day)[0][1]}</p>
                    {p.notes[recall.day] && (
                      <p className="sub mt-3 whitespace-pre-wrap break-words">Your takeaway · {p.notes[recall.day].text}</p>
                    )}
                  </details>
                </div>
              ) : day === 1 || day === 8 ? (
                <p>{day === 1
                  ? <>Create a file called <code>router.py</code>. In its folder, run <code>python3 --version</code> (Windows <code>py --version</code>). Use Python 3.11 or newer for the labs.</>
                  : "Check your Python basics. Can you write a function that returns a label for a support ticket and test it with a blank message?"}</p>
              ) : <p className="sub">This step assumes the Python basics you skipped. <Link className="link" href={href(7)}>Review Day 7</Link></p>}
            </>
          )}
          {current === 1 && (
            <>
              <p>Read the linked section, then use the lesson examples to answer from memory.</p>
              <h3>{concept[0]}</h3>
              {reference}
              <WorkedExample day={day} />
              {walkthrough}
              <details>
                <summary className="link">Compare your reasoning</summary>
                <p className="mt-2">{concept[1]}</p>
              </details>
            </>
          )}
          {current === 2 && (
            <>
              <p>{l.task}.</p>
              <div className="grid gap-2 rounded-xl bg-accent/60 p-4 text-sm">
                <h3>What to save</h3>
                <p>{l.output}</p>
                <p><strong>Check · </strong>{l.check}.</p>
              </div>
              <BuildTools day={day} />
              {day === 59 && (
                <div className="grid gap-2">
                  <Link className="link" href={href(43)}>Revisit the Day 43 benchmark →</Link>
                  {p.notes[43] && <p className="sub whitespace-pre-wrap break-words">{p.notes[43].text}</p>}
                </div>
              )}
              {lab && (
                <PythonLab day={day} level={p.level} />
              )}
              {reference}
              {walkthrough}
              {project && <Milestone day={day} />}
              <details>
                <summary className="link">Build notes · Save where you stopped</summary>
                <p className="sub my-3">Record what worked and what to try next. You can add your takeaway to the same note in Reflect.</p>
                <Note day={day} />
              </details>
            </>
          )}
          {current === 3 && (
            <>
              <p><strong>Success check · </strong>{l.check}.</p>
              {lab && (
                <details>
                  <summary className="link">Review the exercise</summary>
                  <p className="mt-2">{lab.exercise}</p>
                </details>
              )}
              <p>Change one input to make your solution fail. Predict the result, run the check and explain any surprise.</p>
              {day === 10 && (
                <p>With a 1,024-token window, 120 tokens of instructions and 200 reserved for the reply, try questions of 703, 704 and 705 tokens without history. Assume formatting is included.</p>
              )}
              {drills[day] && (
                <Link className="secondary justify-self-start" href={`/practice?lab=${day}`}>
                  Practical · {drills[day].title} →
                </Link>
              )}
              {project && (
                <>
                  <p><strong>Acceptance test · </strong>{project.test}</p>
                  <Link className="link" href={`/practice?project=${day}`}>
                    Run the demo and failure drill →
                  </Link>
                </>
              )}
              {!lab && <h3>{scenario[0]}</h3>}
              <details>
                <summary className="link">Check your result</summary>
                <p className="mt-2">{lab ? lab.verify : scenario[1]}</p>
                {day === 10 && <p className="mt-2">704 tokens fit exactly. At 705, ask for a shorter question.</p>}
              </details>
            </>
          )}
          {current === 4 && (
            <>
              {l.review && <p><strong>Weekly mock interview · </strong>{l.review}</p>}
              <Quiz ids={dailyQuiz(day)} />
              <Checkpoint lesson={l} />
            </>
          )}
          {finalStep && (
            <>
              <p>What did you build? Write one sentence about a failure and how you checked your fix.</p>
              <Note day={day} />
              {completed ? (
                <p role="status" className="pill w-fit">
                  Completed · {new Date(completed).toLocaleDateString()} · Reviews scheduled
                </p>
              ) : (
                <p className="sub">Complete this lesson to schedule two recall cards for tomorrow.</p>
              )}
            </>
          )}
          <div className="row border-t pt-4">
            {current > 0 && (
              <button className="secondary" onClick={() => goTo(current - 1)}>Back</button>
            )}
            {!finalStep ? (
              <button className="btn ml-auto" onClick={() => goTo(current + 1, true)}>
                Next · {steps[current + 1].name} →
              </button>
            ) : !completed ? (
              <button className="btn ml-auto" onClick={complete}>Complete lesson</button>
            ) : day === lessons.length ? (
              <Link className="btn ml-auto" href="/projects">Review your portfolio →</Link>
            ) : (
              <Link className="btn ml-auto" href={href(day + 1)}>Day {day + 1} →</Link>
            )}
          </div>
          <Link className="link justify-self-start" href="/">
            {completed ? "Return to dashboard" : "Pause session"}
          </Link>
        </section>
      </div>
      <nav aria-label="Browse lessons" className="row">
        {previous && <Link className="link" href={href(previous.day)}>← Day {previous.day}</Link>}
        {day < lessons.length && !(completed && finalStep) && (
          <Link className="link ml-auto" href={href(day + 1)}>Preview Day {day + 1} →</Link>
        )}
      </nav>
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
    </article>
  );
}

function PythonLab({ day, level }: { day: number; level: string }) {
  const lab = labs[day - 1];
  const lineCount = lab.code.split("\n").length;
  const [codeOpen, setCodeOpen] = useState(lineCount <= 12);
  const [copy, status] = useState("Copy");
  return (
    <>
      <p className="sub">
        Predict the output. Save the example as <code>router.py</code> and run{" "}
        <code>python3 router.py</code> (Windows <code>py router.py</code>).
        Keep your edits locally for the next step.
      </p>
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
      <h3>Practice · {level}</h3>
      <p>{lab.exercise}</p>
      <details open={level === "Developer"}>
        <summary className="link">Developer challenge</summary>
        <p className="mt-2">{lab.stretch}</p>
      </details>
    </>
  );
}
