import { useState } from "react";
import Link from "next/link";
import { examples, starters } from "@/data/fieldwork";
import { href } from "@/data/course";

const experiments: Record<number, {
  label: string; max: number; initial: number; result: (value: number) => string;
}> = {
  8: {
    label: "Learning rate in tenths", max: 12, initial: 1,
    result: n => `One update from 0 gives w = ${(0.2 * n).toFixed(1)}. Loss moves from 1 to ${((0.2 * n - 1) ** 2).toFixed(2)}. Try 11 to see an overshoot that makes loss worse.`,
  },
  10: {
    label: "Question tokens", max: 800, initial: 704,
    result: n => `1,024 total − 120 instructions − 200 reply − ${n} question = ${704 - n}. ${n > 704 ? "Shorten the question even with no history." : "Use the remaining space for complete turns."}`,
  },
  32: {
    label: "Angle between two unit vectors in degrees", max: 180, initial: 90,
    result: n => `Cosine similarity is ${Math.cos(n * Math.PI / 180).toFixed(2)}. Compare 0°, 90° and 180°.`,
  },
  43: {
    label: "Recovered exact IDs out of ten", max: 10, initial: 8,
    result: n => `Index recall is ${n * 10}%. Missing IDs · ${10 - n}. Compare latency before choosing a setting.`,
  },
  56: {
    label: "Passages kept from A, X, B, Y, C", max: 5, initial: 2,
    result: n => {
      const hits = Math.ceil(n / 2);
      return `Relevant IDs are A, B and C. Recall is ${hits}/3. Precision is ${n ? hits + "/" + n : "undefined with no results"}.`;
    },
  },
  103: {
    label: "Additional paid attempts", max: 10, initial: 2,
    result: n => `Illustrative rate of 2¢ per attempt. Ten successful tasks plus ${n} retries cost ${20 + 2*n}¢ total or ${((20 + 2*n)/10).toFixed(1)}¢ per success.`,
  },
};

export function WorkedExample({ day }: { day: number }) {
  const demo = experiments[day];
  const [value, change] = useState(demo?.initial ?? 0);
  const example = examples[day];
  if (!demo && !example) return null;
  return (
    <section className="grid min-w-0 gap-3 rounded-xl bg-accent/60 p-4 text-sm leading-relaxed">
      <h3>{example?.title ?? "Try it yourself"}</h3>
      {example && <p>{example.text}</p>}
      {example?.commands && <pre className="min-w-0 whitespace-pre-wrap wrap-anywhere rounded-lg bg-card p-3 text-xs leading-6">{example.commands}</pre>}
      {demo && (
        <label className="grid gap-2">
          <span className="font-medium">{demo.label} · {value}</span>
          <input type="range" min="0" max={demo.max} value={value}
            className="w-full cursor-pointer border-0 p-0 accent-primary"
            onChange={e => change(Number(e.target.value))} />
          <output aria-live="polite">{demo.result(value)}</output>
        </label>
      )}
      {example?.link && <a className="link" target="_blank" rel="noreferrer" href={example.link[1]}>{example.link[0]} ↗</a>}
    </section>
  );
}

export function Setup({ day }: { day: number }) {
  const starter = starters[day];
  let setup = "Use synthetic data and local files. No paid API or account is required.";
  if (day <= 42) setup = "Python 3.11+ for the core script. Local models are optional. Use the recorded examples without a model download or API key.";
  if (day >= 40 && day <= 44) setup = "For live SQL use a local PostgreSQL practice database with pgvector and psql. Follow Days 40–42 in order. The recorded results support a walkthrough without a database.";
  if (day === 1) setup = "Start here with Python 3.11+ and a text editor. You need no previous lessons or API key.";
  if (day >= 45 && day <= 60) setup = "Use local text files and fixture answers. Cloud search and hosted model accounts in the readings are optional and may incur charges.";
  if (day === 46) setup = "In a Python 3.14 virtual environment, use a synthetic two-page policy.pdf with pypdf. The example uses local extraction. OCR is optional.";
  if (day >= 61 && day <= 90) setup = "Use Python 3.14 and local fixtures. Start with the SDK examples on Days 61, 70, 77 and 81 as you reach them. Skip hosted tracing and paid model calls.";
  if (starter) setup = (day < 12 ? "Optional array exercise. " : "") + "The downloadable starter uses Python 3.14 and a fresh virtual environment. Install packages once. No model key or hosted service needed.";
  if (day === 7) setup = "Use Python 3.11+ with venv and Git installed. On Windows replace python3 with py. Work in a new local folder, with no remote repository required.";
  if (day === 108) setup = "Run the tests locally first. Check your GitHub Actions allowance before using hosted runners. Live model jobs may cost money.";
  if (day === 101 || day === 114) setup = "Extend the local FastAPI fixture from Day 100. Use fake model replies for load and failure tests.";
  if (day === 109 || day === 118) setup = "Use a local Docker engine with Linux containers. Check your Docker Desktop license if applicable. The Day 109 Python fixture can simulate readiness checks without a container.";
  return <p className="sub"><strong>Setup · </strong>{setup}</p>;
}

export function BuildTools({ day }: { day: number }) {
  const starter = starters[day];
  if (day === 43) return (
    <div className="grid gap-3 text-sm">
      <p>Check that P wins Q1 in <Link href={href(42)} className="link">Day 42</Link>. Keep the cosine distance ordering. In that database, run the benchmark in a fresh connection.</p>
      <a className="link" download href="/examples/faq/43-index.sql">Download 43-index.sql ↓</a>
      <code className="break-words">psql -X -v ON_ERROR_STOP=1 -d faq_lab -f 43-index.sql</code>
      <p>Look for an index scan on corpus_hnsw. Compare exact search and both ef_search settings. Pick a setting for a 90% recall target and explain the latency cost. Save your table in Build notes for Day 59.</p>
      <details>
        <summary className="link">Compare with a recorded local run</summary>
        <p className="mt-2">PGlite, 10,000 synthetic 64-dimensional vectors, 20 fixed queries, one run. Index build took 5.35 seconds. Exact search averaged 3.55 ms. At ef = 10, recall was 84% at 0.65 ms. At ef = 80 it was 90.5% at 1.70 ms. Your graph and timings may vary. Repeat before making a production decision.</p>
      </details>
    </div>
  );
  if (!starter) return null;
  return (
    <details className="min-w-0 rounded-xl border p-4" open={day > 42}>
      <summary className="link break-words">{day < 12 ? "Optional exercise" : "Local starter"} · {starter.file}</summary>
      <div className="mt-3 grid min-w-0 gap-3 text-sm">
        <a className="link" download href={`/examples/skills/${starter.file}`}>Download {starter.file} ↓</a>
        <p>Save the file in a new folder. Run these commands there with Python 3.14.
          On Windows use <code>py -3.14</code> and activate with <code className="break-all">.venv\Scripts\Activate.ps1</code> in PowerShell.</p>
        <pre className="min-w-0 whitespace-pre-wrap wrap-anywhere rounded-lg bg-accent p-3 text-xs leading-6">{`python3 -m venv .venv
source .venv/bin/activate
python -m pip install ${starter.packages}
python ${starter.file}`}</pre>
        <p>{starter.check}</p>
        {day === 109 && <a className="link" download href="/examples/skills/Dockerfile">Download Dockerfile ↓</a>}
      </div>
    </details>
  );
}
