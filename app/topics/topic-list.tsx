"use client";

import { ArrowRight, ArrowUp, Check, ChevronRight, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useProgress } from "@/components/learning/store";
import { href, lessons, months } from "@/data/course";
import { nextLesson, stepLabel } from "@/lib/study";
import { discoveries } from "@/data/discoveries";

// Each group starts at a stable day ID. Lesson titles and order come from the syllabus.
const groups = [
  { start: 1, name: "Python and data", extra: "Virtual environments, Git, NumPy arrays and pandas DataFrames" },
  { start: 8, name: "How models learn", extra: "Probability, vectors, matrices, neural networks, loss and gradient descent" },
  { start: 15, name: "Prompting and classification", extra: "Training, validation and test splits, class imbalance and data leakage" },
  { start: 22, name: "Conversational apps", extra: "Async I/O, HTTP streams and session state" },
  { start: 31, name: "Semantic search", extra: "Vector norms, dot products and similarity thresholds" },
  { start: 37, name: "Local models", extra: "Hugging Face model cards, tokenizers and inference hardware" },
  { start: 40, name: "Vector databases", extra: "SQL joins, indexes, HNSW and reciprocal rank fusion" },
  { start: 46, name: "Document processing", extra: "PDF text extraction, OCR and source metadata" },
  { start: 50, name: "Retrieval-augmented generation", extra: "Candidate recall, context precision and citation accuracy" },
  { start: 61, name: "Tools and LangChain", extra: "Pydantic schemas, function calling and concurrent reads" },
  { start: 68, name: "Workflows and memory", extra: "State transitions, thread identity and event logs" },
  { start: 75, name: "Model Context Protocol", extra: "JSON-RPC, transports and capability negotiation" },
  { start: 80, name: "Agents and LangGraph", extra: "Graph nodes, conditional edges and multi-agent handoffs" },
  { start: 91, name: "Quality and safety", extra: "Sampling bias, evaluator agreement and authorization checks" },
  { start: 100, name: "APIs and deployment", extra: "Queues, rate limits, distributed tracing, Docker and CI/CD" },
  { start: 111, name: "Capstone and interviews", extra: "Architecture diagrams, tradeoffs and incident reviews" },
];

const challenges = new Map(discoveries.map(item => [item.day, item.topic]));
const sections = groups.map((group, index) => {
  const nextStart = groups[index + 1]?.start ?? Infinity;
  return {
    ...group,
    lessons: lessons.filter(l => l.day >= group.start && l.day < nextStart),
  };
});

export function TopicList() {
  // A lesson link must reach its day even if an earlier search hid that row.
  return <TopicSearch key={useRouter().bfcacheId} />;
}

function TopicSearch() {
  const { p } = useProgress();
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const dayNumber = query.match(/^(?:day\s*)?(\d+)$/)?.[1];
  const next = nextLesson(lessons, p);
  const matches = sections
    .map(group => ({
      ...group,
      lessons: group.lessons.filter(l => {
        if (dayNumber) return l.day === Number(dayNumber);
        return [group.name, group.extra, l.title, challenges.get(l.day)]
          .some(text => text?.toLowerCase().includes(query));
      }),
    }))
    .filter(group => group.lessons.length);
  const count = matches.reduce((total, group) => total + group.lessons.length, 0);

  return (
    <>
      <div className="row" id="find-topic">
        <label className="relative flex-1 basis-60">
          <Search size={17} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
          <input
            className="w-full bg-card pl-10"
            type="search"
            aria-label="Search topics"
            placeholder="Search topics or a day number"
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </label>
        {next && (
          <Link className="btn" href={href(next.day)}>
            {p.study[next.day] ? "Resume" : Object.keys(p.completed).length ? "Next in order ·" : "Start with"} Day {next.day}
            <ArrowRight size={16} />
          </Link>
        )}
      </div>
      {query ? (
        <div className="row">
          <span role="status" className="sub">
            {count ? `${count} of ${lessons.length} days` : "No topics found."}
          </span>
          <button className="link" onClick={() => setSearch("")}>Show all topics</button>
        </div>
      ) : (
        <nav aria-label="Jump to month" className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {months.map((name, index) => (
            <a key={name} href={`#month-${index + 1}`}
              className="rounded-xl border bg-card p-4 text-sm font-medium hover:border-primary">
              <span className="mb-1 block text-xs text-primary">Month {index + 1}</span>
              {name}
            </a>
          ))}
        </nav>
      )}
      {months.map((name, index) => {
        const month = index + 1;
        const list = matches.filter(group => group.lessons[0].month === month);
        if (!list.length) return null;
        return (
          <section key={name} id={`month-${month}`} className="mt-3 scroll-mt-5">
            <div className="row mb-3">
              <h2><span className="text-primary">Month {month}</span> · {name}</h2>
              <a href="#find-topic" className="link inline-flex items-center gap-1">
                Back to search <ArrowUp size={14} />
              </a>
            </div>
            <div className="divide-y rounded-2xl border bg-card">
              {list.map(group => (
                <div key={group.start} className="grid items-start gap-3 p-4 sm:p-5 lg:grid-cols-[30%_1fr] lg:gap-8">
                  <div>
                    <h3>{group.name}</h3>
                    <p className="sub mt-1">Extra study · {group.extra}</p>
                  </div>
                  <ol className="divide-y">
                    {group.lessons.map(l => (
                      <li key={l.day} id={`topic-${l.day}`} className="scroll-mt-24 target:bg-accent">
                        <Link href={href(l.day)} prefetch={false}
                          className="flex items-center gap-3 py-3 text-sm font-medium hover:text-primary">
                          <span className="w-14 shrink-0 text-xs text-muted-foreground tabular-nums">Day {l.day}</span>
                          <span className="flex-1">
                            {l.title}
                            {p.study[l.day] && !p.completed[l.day] && (
                              <span className="mt-1 block text-xs text-primary">{stepLabel(p, l.day)}</span>
                            )}
                            {challenges.has(l.day) && (
                              <span className="mt-1 block text-xs font-normal text-primary">
                                Optional · {challenges.get(l.day)}
                              </span>
                            )}
                          </span>
                          {p.completed[l.day] ? (
                            <span className="text-primary"><Check size={16} /><span className="sr-only">Completed</span></span>
                          ) : (
                            <ChevronRight size={15} className="text-muted-foreground" />
                          )}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
