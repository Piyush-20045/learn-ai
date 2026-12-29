"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ClipboardCheck, Mic, Target } from "lucide-react";
import { useProgress } from "@/components/learning/store";
import { Quiz } from "@/components/learning/quiz";
import { dailyQuiz, quiz } from "@/data/quiz";
import { demos, labs } from "@/data/drills";
import { projects } from "@/data/projects";
import { href, lessons } from "@/data/course";
import { evidenceFor, practicalResult, questionDay, subjects } from "@/lib/practice";
import { nextLesson } from "@/lib/study";
import { Practical } from "./practical";
import { Interview } from "./interview";

const tabs = [
  { title: "Skills", icon: Target, href: "/practice" },
  { title: "Practical labs", icon: ClipboardCheck, href: "/practice?view=labs" },
  { title: "Mock interviews", icon: Mic, href: "/practice?view=interviews" },
];

export default function PracticePage() {
  return <Suspense fallback={<h1>Practice</h1>}><Practice /></Suspense>;
}

function Practice() {
  const params = useSearchParams();
  const { bfcacheId } = useRouter();
  const lab = Number(params.get("lab"));
  const project = Number(params.get("project"));
  const interview = Number(params.get("interview"));
  const retry = params.get("quiz") ?? "";
  const day = Number(params.get("day"));
  const tab = demos[interview] || params.get("view") === "interviews" ? 2
    : labs[lab] || demos[project] || params.get("view") === "labs" ? 1 : 0;
  const ids = Object.hasOwn(quiz, retry) ? [retry] :
    lessons[day - 1] ? dailyQuiz(day) : null;

  return (
    <div className="stack">
      <h1>Practice</h1>
      <nav aria-label="Practice areas" className="flex flex-wrap gap-2">
        {tabs.map(({ href, title, icon: Icon }, i) => (
          <Link key={href} href={href} aria-current={i === tab ? "page" : undefined}
            className={i === tab ? "btn" : "secondary"}>
            <Icon size={16} />{title}
          </Link>
        ))}
      </nav>
      <div key={bfcacheId + params.toString()} className="stack">
        {ids ? (
          <div className="panel stack max-w-2xl">
            <Quiz ids={ids} />
            <Link className="link" href={href(questionDay(ids[0]))}>
              Review Day {questionDay(ids[0])} · {lessons[questionDay(ids[0]) - 1].title} →
            </Link>
          </div>
        ) : labs[lab] ? <Practical day={lab} /> :
          demos[project] ? <Practical day={project} /> :
          demos[interview] ? <Interview day={interview} /> :
          tab === 2 ? <Interviews /> : tab === 1 ? <LabList /> : <Skills />}
      </div>
    </div>
  );
}

function drillLink(day: number) {
  return `/practice?${labs[day] ? "lab" : "project"}=${day}`;
}

function Skills() {
  const { p } = useProgress();
  const list = subjects.filter(s => !p.skipPython || s.end > 7)
    .map(subject => ({ ...subject, ...evidenceFor(p, subject) }));
  const missed = list.flatMap(row => row.missed);
  const failed = list.flatMap(row => row.failed);
  const weakDay = list.find(row => row.weakDay)?.weakDay;
  const dueLab = list.flatMap(row => row.drills)
    .find(day => p.completed[day] && practicalResult(p.practice, day) === undefined);
  const day = nextLesson(lessons, p)?.day ?? 120;
  const action = failed.length ? { day: failed[0], href: drillLink(failed[0]), text: "Retry practical" }
    : missed.length ? { day: questionDay(missed[0]), href: "/practice?quiz=" + missed[0], text: "Retry question" }
    : weakDay ? { day: weakDay, href: "/practice?day=" + weakDay, text: "Practice recall" }
    : dueLab ? { day: dueLab, href: drillLink(dueLab), text: "Try the practical" }
    : { day, href: "/practice?day=" + day, text: "Take the quiz" };

  return (
    <>
      <section className="panel row border-primary/25">
        <div className="grid max-w-xl gap-2">
          <span className="label">Next practice · Day {action.day}</span>
          <h2>{lessons[action.day - 1].title}</h2>
          <p className="sub">{missed.length || failed.length
            ? `${missed.length} missed or skipped questions · ${failed.length} practicals to revisit`
            : lessons[action.day - 1].check + "."}</p>
        </div>
        <Link className="btn" href={action.href}>{action.text} <ArrowRight size={15} /></Link>
      </section>
      <div className="grid gap-1">
        <h2>Evidence by subject</h2>
        <p className="sub">Recall counts the latest Good or Easy ratings. Quizzes count each question once.
          Practical work requires a separate demonstration and self-assessment.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {list.map(row => {
          const remaining = row.drills.find(d => practicalResult(p.practice, d) !== true);
          const drill = row.failed[0] ?? remaining ?? row.drills[0];
          const start = lessons.find(l => l.day >= row.start && l.day <= row.end && !p.practice.quiz[l.day])?.day ?? row.start;
          return (
            <section className="panel grid content-start gap-4" key={row.start}>
              <div>
                <span className="label">Days {row.start}–{row.end}</span>
                <h3 className="mt-1 text-lg">{row.name}</h3>
              </div>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div><dt className="sub">Lessons</dt><dd>{row.completed} / {row.end - row.start + 1} complete</dd></div>
                <div><dt className="sub">Recall</dt><dd>{row.recallCount ? `${row.recallGood} / ${row.recallCount} rated well` : "Not assessed"}</dd></div>
                <div><dt className="sub">Quiz</dt>
                  <dd>{row.quizCount ? `${row.correct} / ${row.quizCount} correct` : "Not assessed"}</dd>
                  {(row.quizCount + row.skipped > 0) && <dd className="sub">{row.firstCorrect} right first try · {row.skipped} skipped</dd>}
                </div>
                <div><dt className="sub">Practical</dt><dd>{row.assessed ? `${row.passed} / ${row.drills.length} demonstrated` : "Not assessed"}</dd></div>
              </dl>
              <div className="flex flex-wrap gap-x-4 gap-y-2 border-t pt-3">
                {row.missed.length ? (
                  <Link className="link" href={`/practice?quiz=${row.missed[0]}`}>
                    Retry {quiz[row.missed[0]].kind.toLowerCase()} · Day {questionDay(row.missed[0])}
                  </Link>
                ) : <Link className="link" href={`/practice?day=${start}`}>Day {start} quiz</Link>}
                <Link className="link" href={drillLink(drill)}>
                  {row.failed.length ? "Retry" : remaining ? "Open" : "Review"} Day {drill} practical
                </Link>
                {row.weakDay && <Link className="link" href={href(row.weakDay)}>Revisit Day {row.weakDay} · weak recall</Link>}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

function LabList() {
  const { p } = useProgress();
  const days = subjects.flatMap(s => s.drills).filter(day => !p.skipPython || day > 7);
  return (
    <>
      <p className="sub">Try each weekly challenge before reading the check. Project drills cover a demo and a failure.
        Each record is independent of your project checklist.</p>
      <div className="divide-y rounded-2xl border bg-card">
        {days.map(day => {
          const result = practicalResult(p.practice, day);
          return (
            <Link key={day} href={drillLink(day)} className="row p-4 hover:bg-accent">
              <div>
                <span className="label">Day {day} · {demos[day] ? "Project" : day === 39 ? "Extra lab" : "Week " + day / 7}</span>
                <h3 className="mt-1">{labs[day]?.title ?? lessons[day - 1].title}</h3>
              </div>
              <span className="link">{result === undefined ? "Not assessed" : result ? "Demonstrated" : "Retry"} →</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

function Interviews() {
  const { p } = useProgress();
  return (
    <>
      <p className="sub">Choose a project. Take two minutes per answer, score your explanation and finish with one priority for your portfolio.</p>
      <div className="grid gap-4 lg:grid-cols-2">
        {projects.map(({ day, title, outcome }) => {
          const count = p.practice.interviews[day]?.rounds.length ?? 0;
          return (
            <section key={day} className="panel grid content-start gap-3">
              <span className="label">Day {day} · {count} / 3 prompts</span>
              <h2>{title}</h2>
              <p className="sub">{outcome}</p>
              <Link href={`/practice?interview=${day}`} className="link">
                {count === 3 ? "Review interview" : count ? "Resume interview" : "Start interview"} →
              </Link>
            </section>
          );
        })}
      </div>
    </>
  );
}
