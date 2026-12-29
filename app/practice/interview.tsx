import Link from "next/link";
import { useState } from "react";
import { demos, portfolio, speaking } from "@/data/drills";
import { projects } from "@/data/projects";
import { priority, type Rubric } from "@/lib/practice";
import { SpeakingTimer } from "@/components/learning/checkpoint";
import { SelfCheck } from "@/components/learning/rubric";
import { useProgress, update } from "@/components/learning/store";

const topics = ["Design decision", "Measured result", "Changed constraint"];

export function Interview({ day }: { day: number }) {
  const { p } = useProgress();
  const index = projects.findIndex(project => project.day === day);
  const rounds = p.practice.interviews[day]?.rounds ?? [];
  const [retry, startOver] = useState(false);
  const round = retry ? 0 : rounds.length;
  const observed = p.practice.projects[day]?.observation;
  const checked = p.practice.portfolio[day] ?? portfolio.map(() => false);
  return (
    <section className="panel stack max-w-3xl">
      <div className="row">
        <span className="label">Mock interview · Project {index + 1}</span>
        <Link className="link" href={`/practice?project=${day}`}>Practice the demo →</Link>
      </div>
      <h2>{projects[index].title}</h2>
      {observed && (
        <details>
          <summary className="link">Review your last demo evidence</summary>
          <p className="mt-2 whitespace-pre-wrap wrap-anywhere">{observed}</p>
        </details>
      )}
      {round < 3 ? (
        <Prompt key={round} day={day} round={round} save={checks => {
          if (update(d => {
            d.practice.interviews[day] = {
              rounds: [...rounds.slice(0, round), checks], at: new Date().toISOString(),
            };
          })) startOver(false);
        }} />
      ) : (
        <>
          <h3 role="status">Interview complete · self-assessment</h3>
          <ul className="grid gap-3">
            {rounds.map((checks, i) => (
              <li className="grid gap-1" key={topics[i]}>
                <strong>{topics[i]} · {checks.filter(Boolean).length} / 3</strong>
                <p className="sub">{checks.every(Boolean) ? "All three criteria met" :
                  "Practice " + ["clarity", "evidence", "tradeoffs"].filter((_, n) => !checks[n]).join(", ")}</p>
              </li>
            ))}
          </ul>
          <fieldset className="grid min-w-0 gap-3 border-t pt-4">
            <legend className="pr-3 font-semibold">Portfolio checklist · {checked.filter(Boolean).length} / {portfolio.length}</legend>
            {portfolio.map((item, i) => (
              <label key={item} className="flex items-start gap-3 text-sm">
                <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-primary" checked={checked[i]}
                  onChange={event => update(d => {
                    const list = d.practice.portfolio[day] ??= portfolio.map(() => false);
                    list[i] = event.target.checked;
                  })} />
                {item}
              </label>
            ))}
          </fieldset>
          <div className="grid gap-2 rounded-xl bg-accent p-4" aria-live="polite">
            <h3>Next priority</h3>
            <p>{priority(p.practice, day)}</p>
          </div>
          <div className="row">
            <button className="secondary" onClick={() => startOver(true)}>Repeat interview</button>
            <Link className="link" href={`/projects#project-${index+1}`}>Open project →</Link>
          </div>
        </>
      )}
    </section>
  );
}

function Prompt({ day, round, save }: { day: number; round: number; save: (checks: Rubric) => void }) {
  const [checks, setChecks] = useState<Rubric>([false, false, false]);
  return (
    <>
      <div className="grid gap-2 rounded-xl bg-accent p-4" aria-live="polite">
        <span className="label">{round + 1} of 3 · {topics[round]}</span>
        <h3 className="text-lg">{demos[day].prompts[round]}</h3>
      </div>
      <p className="sub">Answer aloud in two minutes. No recording is made. Use your own measurements or clearly label a replay.</p>
      <SpeakingTimer />
      <SelfCheck labels={speaking} checks={checks} onChange={setChecks} />
      <p className="sub">Mark what you covered. A new interview replaces the previous scores when you save the first round.</p>
      <button className="btn justify-self-start" onClick={() => save(checks)}>
        {round === 2 ? "Finish interview" : "Save and continue"}
      </button>
    </>
  );
}
