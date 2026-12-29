"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { href, lessons } from "@/data/course";
import { quiz } from "@/data/quiz";
import { choiceOrder, questionDay, recordAnswer } from "@/lib/practice";
import { update, useProgress } from "./store";

export function Quiz({ ids }: { ids: string[] }) {
  const { p, invalid } = useProgress();
  const [queue, setQueue] = useState(ids);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const id = queue[0];
  const card = quiz[id];
  const day = id && questionDay(id);
  const picked = answers[id];
  const revealed = picked !== undefined;
  const missed = ids.filter(key => answers[key] !== undefined && answers[key] !== 0);
  const score = Object.keys(answers).length - missed.length;
  const attempts = p.practice.quiz[id]?.attempts ?? 0;

  function submit(choice: number | null) {
    if (revealed) return;
    const saved = update(d => recordAnswer(d.practice, id, choice, new Date().toISOString()));
    if (saved || invalid) setAnswers({ ...answers, [id]: choice });
  }

  function restart(keys: string[]) {
    const next = { ...answers };
    keys.forEach(key => delete next[key]);
    setAnswers(next);
    setQueue(keys);
    heading.current?.focus();
  }

  return (
    <section className="stack rounded-xl border p-4" aria-label="Graded quiz">
      <div className="row">
        <h2 ref={heading} tabIndex={-1}>Quick quiz</h2>
        <span className="pill">{score} / {ids.length} correct</span>
      </div>
      {ids.length > 1 && (
        <div aria-hidden className="flex gap-2">
          {ids.map(key => (
            <span key={key} className={`h-1.5 flex-1 rounded-full ${
              answers[key] === undefined ? "bg-border" :
              answers[key] === 0 ? "bg-primary" : "bg-amber-500"
            }`} />
          ))}
        </div>
      )}
      {card ? (
        <>
          <div className="grid gap-2" aria-live="polite">
            <p className="label">{card.kind} · Day {day}</p>
            <h3>{card.prompt}</h3>
          </div>
          <div className="grid gap-2">
            {choiceOrder(id, Math.max(0, attempts - Number(revealed))).map((index, i) => (
              <button
                key={index}
                disabled={revealed}
                className={`flex items-center gap-3 rounded-xl border p-3 text-left text-sm enabled:hover:border-primary enabled:hover:bg-accent ${
                  revealed && index === 0 ? "border-primary bg-accent text-primary" :
                    picked === index ? "border-amber-500" : ""
                }`}
                onClick={() => submit(index)}
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-md border bg-card">
                  {revealed && index === 0 ? <Check size={16} aria-label="Correct" /> : "ABC"[i]}
                </span>
                <span>{card.choices[index]}{picked === index && <strong> · Your answer</strong>}</span>
              </button>
            ))}
          </div>
          {revealed ? (
            <>
              <div className="grid gap-2 text-sm" role="status">
                <strong>{picked === 0 ? "Correct" : picked === null ? "Skipped" : "Incorrect"}</strong>
                {picked !== 0 && <p>Answer · {card.choices[0]}</p>}
                <p>{card.why}</p>
              </div>
              <button className="btn justify-self-start" onClick={() => {
                setQueue(queue.slice(1));
                heading.current?.focus();
              }}>
                {queue.length > 1 ? "Next question" : "See results"}
              </button>
            </>
          ) : (
            <button className="link justify-self-start" onClick={() => submit(null)}>Skip question</button>
          )}
        </>
      ) : (
        <>
          <p role="status">{missed.length
            ? "Review these questions and retry just the ones you missed or skipped."
            : "All clear. Explain one answer without looking at the choices."}</p>
          {missed.map(key => {
            const n = questionDay(key);
            return (
              <Link className="link" key={key} href={href(n)}>
                {quiz[key].kind} · Day {n} · {lessons[n - 1].title} →
              </Link>
            );
          })}
          <div className="row">
            <button className="secondary" onClick={() => restart(missed.length ? missed : ids)}>
              <RotateCcw size={15} />{missed.length ? "Retry missed" : "Play again"}
            </button>
            <Link className="link" href="/practice">See skill evidence →</Link>
          </div>
        </>
      )}
    </section>
  );
}
