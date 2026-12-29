# AI/120 — 120 Days of AI

A browser-local learning workspace for applied AI development. Open / to start.
No account, server database, model key or paid services are needed.

## Run and verify

Use Node.js 24, pnpm 10 and Python 3.11+ for the lesson exercises and tests.

- Run `pnpm install --frozen-lockfile` then `pnpm dev` and open http://localhost:3000.
- Run `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test` and `pnpm build`.
- Start a production build with `pnpm start`. On Vercel use the Next.js preset and the committed pnpm lockfile. No environment variables are needed.

## Study path

Start on **Dashboard**. Set your daily minutes in Settings and follow the suggested stopping point. Select **Start learning** or **Resume** to open your current step.

Each day follows **Prepare → Learn → Build → Test → Explain → Reflect**. Use **Next** to check off a step or select a step to revisit it. When a build spans sessions, save your code locally and write your next action in Build notes. Choose **Pause session** to return to the dashboard. Reflect opens the same note. Only **Complete lesson** schedules revision.

Open **Topics** in the sidebar for the ordered list of lessons. Search by subject or day, or jump to a month. Expand **Skills to review** to find prerequisites, worked examples and optional extensions. Each group links to a project. The [learning experience plan](docs/learning-phases.md) tracks the three phases.

**Prepare** shows which earlier skills to revisit and what to save. **Learn** names the exact section to read. Try the sliders on Days 8, 10, 32, 43, 56 and 103. **Build** includes the expected output and its check. The extra Python starters were tested on Python 3.14 in separate virtual environments. Day 43 uses PostgreSQL with pgvector or a recorded benchmark. The [curriculum audit](docs/phase-2-audit.md) covers setup, hands-on checks and limitations.

1. Days 1–30 cover Python, baselines, tokens, prompting and two model-backed applications.
2. Days 31–60 cover local inference, embeddings, pgvector and grounded document answers.
3. Days 61–90 cover tools, state, MCP and an approval workflow.
4. Days 91–120 cover evaluation, privacy, operations, a capstone and interview preparation.

The dashboard rotates through 40 sourced AI facts by local date. Use the Mini challenges filter in Roadmap to find all 20 optional exercises.

All 120 days support completion, notes, timed speaking practice and two scheduled recall cards. Days 1–42 include optional guided labs. Days 43–120 use compact build tasks and linked references. Use synthetic data.

## Practice

In **Explain**, answer one question each on concepts, output prediction and debugging. The quiz mixes today's lesson with recent material. Check the explanation after each answer, then retry only the missed or skipped questions. The separate spoken checkpoint uses a self-assessment for clarity, evidence and tradeoffs.

Open **Practice** in the sidebar to see your next exercise and evidence across 16 subjects.

- **Skills** separates lesson completion, latest recall ratings, quiz results and practical demonstrations. Quiz scores count each question once under its source day. Skips stay visible for retry. First-try results survive later attempts.
- **Practical labs** includes 17 weekly challenges, an extra local-model exercise on Day 39 and six project drills. Record what happened and tick the criteria you demonstrated. Numerical answers are checked automatically. Observations and project rubric items are self-reported. These records are separate from the Projects checklist.
- **Mock interviews** gives each project three two-minute prompts. Speak aloud, self-assess each round and finish with a portfolio checklist and one next priority. The browser does not record audio.

Settings exports the saved practice records with progress. Active quiz queues, speaking timers and unsaved drafts are temporary. Older backups start with empty practice records.

The optional start date annotates the roadmap. No lesson is date locked. Weekly labs include teach-back questions. Complete a lesson to schedule both recall cards for the next local calendar day. Good follows days 1, 3, 7, 14, 30 and 60 then every 30 days. Easy advances two stages. Hard steps back one and Again resets. Both repeat tomorrow. Mastery begins at stage four.

## Implementation

- App Router pages use the shared layout in components/layout. The lesson route renders trusted MDX through a Server Component and passes it to an interactive reader.
- data/course.ts contains the ordered syllabus and daily guides. data/topics.ts maps skills to projects. data/fieldwork.ts connects worked examples and downloads to their lessons. data/labs.ts contains the core examples, exercises and questions. data/projects.ts defines the six milestones.
- lib/progress.ts validates storage and backups. components/learning/store.ts reads the browser snapshot after hydration. Session time counts visible lesson time and pauses after five inactive minutes. Data stays in this browser profile. Export from Settings before switching devices. Notes may contain private text, so protect the exported JSON.
- lib/study.ts selects the next lesson, divides the time estimate across steps and handles completion. tests/study.test.mjs covers session planning, revision scheduling and older backups.
- data/quiz.ts and data/drills.ts hold graded questions, practical scenarios and interviews. lib/practice.ts summarizes evidence and chooses interview priorities. tests/practice.test.mjs covers grading, data validation and a restored revision cycle.
- Review uses the two stable questions per day from data/labs.ts or data/practice.ts. Preserve day IDs and question order when revising tasks.
- tests/course.test.mjs verifies ordering, weekly alignment, review dates and the outputs of the forty-two examples. Run under multiple TZ values to check date boundaries.

See [the day-by-day curriculum](CURRICULUM.md) for the audit, learning goals, exercises, estimates and interview prompts. Use the dashboard to skip Python without awarding completions. The Projects page shows all six builds and their saved checklists. Find project days and saved notes through Roadmap filters. Revision prioritizes due cards last rated Again or Hard. Settings contains backups.

The original browser key is retained. Version 1 backups load through a migration that moves completed training, evaluation and token lessons to days 8–10 with their review dates and history. Older Day 1 cards retain their original questions. Notes on replaced self-study outlines may need checking because those topics have changed.
