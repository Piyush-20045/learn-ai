import Link from "next/link";
import { useState } from "react";
import { href, lessons } from "@/data/course";
import { labs, demos } from "@/data/drills";
import { practicalResult, type Rubric } from "@/lib/practice";
import { SelfCheck } from "@/components/learning/rubric";
import { useProgress, update } from "@/components/learning/store";

const labCriteria = [
  "I ran the case independently and compared the output with my prediction.",
  "I tested the failure or boundary and recorded what happened.",
  "I can explain the result and one limitation.",
];

export function Practical({ day }: { day: number }) {
  const { p } = useProgress();
  const saved = p.practice.labs[day] ?? p.practice.projects[day];
  const [editing, edit] = useState(false);
  const lab = labs[day];
  const demo = demos[day];
  const passed = practicalResult(p.practice, day);
  const labels = demo?.rubric ?? labCriteria;
  return (
    <section className="panel stack max-w-3xl">
      <div className="row">
        <span className="label">Day {day} · {lab ? "Practical lab" : "Project drill"}</span>
        <Link href={href(day)} className="link">Open lesson →</Link>
      </div>
      <h2>{lab?.title ?? lessons[day - 1].title}</h2>
      {lab ? <p>{lab.task}</p> : (
        <>
          <div className="grid gap-2">
            <h3>Reproduce the demo</h3>
            <p>{demo.demo}</p>
          </div>
          <div className="grid gap-2 rounded-xl bg-accent p-4">
            <h3>Failure drill</h3>
            <p>{demo.failure}</p>
          </div>
        </>
      )}
      {saved && !editing ? (
        <div className="stack border-t pt-4" role="status">
          <h3>{passed ? "Demonstrated · self-assessed" : "Needs practice"} · {new Date(saved.at).toLocaleDateString()}</h3>
          {lab && (
            <p><strong>{saved.answer === lab.answer ? "Correct" : "Incorrect"} · </strong>
              Your answer was {saved.answer}. Expected {lab.answer}. {lab.explanation}</p>
          )}
          <p className="whitespace-pre-wrap wrap-anywhere">{saved.observation}</p>
          <ul className="grid gap-2 text-sm">
            {labels.map((label, i) => <li key={label}>
              <strong>{saved.checks[i] ? "Met" : "Revisit"} · </strong>{label}
            </li>)}
          </ul>
          <div className="row">
            <button className="secondary" onClick={() => edit(true)}>Try again</button>
            <Link className="link" href={demo ? `/practice?interview=${day}` : "/practice"}>
              {demo ? "Start mock interview" : "See skill evidence"} →
            </Link>
          </div>
        </div>
      ) : (
        <EvidenceForm day={day} onDone={() => edit(false)} onCancel={saved ? () => edit(false) : undefined} />
      )}
    </section>
  );
}

function EvidenceForm({ day, onDone, onCancel }: {
  day: number; onDone: () => void; onCancel?: () => void;
}) {
  const [checks, setChecks] = useState<Rubric>([false, false, false]);
  const [observation, setObservation] = useState("");
  const lab = labs[day];
  return (
    <form className="stack" onSubmit={e => {
      e.preventDefault();
      const answer = Number(new FormData(e.currentTarget).get("answer"));
      const record = { checks, observation: observation.trim(), at: new Date().toISOString() };
      if (update(d => {
        if (lab) d.practice.labs[day] = { ...record, answer };
        else d.practice.projects[day] = record;
      })) onDone();
    }}>
      {lab && (
        <label className="grid gap-2 font-medium">{lab.check}
          <input className="max-w-44" name="answer" required min="0" step="1" type="number" placeholder="Whole number" />
        </label>
      )}
      <label className="grid gap-2 font-medium">
        What did you observe?
        <textarea required maxLength={1200} rows={3} value={observation} className="font-normal"
          placeholder="Record the input, actual result and one failure or limitation. Use synthetic data."
          onChange={e => setObservation(e.target.value)} />
      </label>
      <SelfCheck labels={demos[day]?.rubric ?? labCriteria} checks={checks} onChange={setChecks} />
      <p className="sub">
        {lab && "Only the numerical answer is automatically graded. "}
        Check only what you demonstrated. Saving replaces the last attempt. Unchecked items stay marked for practice.
      </p>
      <div className="row">
        <button disabled={!observation.trim()} className="btn">Save evidence</button>
        {onCancel && <button type="button" className="link" onClick={onCancel}>Cancel retry</button>}
      </div>
    </form>
  );
}
