# AI/120 — 120 Days of AI

A browser-local learning workspace for applied AI development. Open / to start.
No account, server database, model key or paid services are needed.

## Run and verify

Use Node.js 24, pnpm 10 and Python 3.11+ for the lesson exercises and tests.

- Run `pnpm install --frozen-lockfile` then `pnpm dev` and open http://localhost:3000.
- Run `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test` and `pnpm build`.
- Start a production build with `pnpm start`. On Vercel use the Next.js preset and the committed pnpm lockfile. No environment variables are needed.

## Study path

1. Days 1–30 cover Python, baselines, tokens, prompting and two model-backed applications.
2. Days 31–60 cover local inference, embeddings, pgvector and grounded document answers.
3. Days 61–90 cover tools, state, MCP and an approval workflow.
4. Days 91–120 cover evaluation, privacy, operations, a capstone and interview preparation.

Days 1–42 are published with local MDX and Python exercises. Run the snippets on your own machine. The remaining days are self-study outlines with tasks, acceptance checks and reading links. They cannot yet be marked complete. Later project work may require separate software such as Ollama or PostgreSQL. Days 36–42 include an optional local Ollama run and three PostgreSQL scripts in public/examples/faq. The default Python labs replay saved observations and run without those services. Use synthetic data.

The optional start date annotates the roadmap. No lesson is date locked. Weekly labs include teach-back questions. Complete a published lesson to schedule both recall cards for the next local calendar day. Good follows days 1, 3, 7, 14, 30 and 60 then every 30 days. Easy advances two stages. Hard steps back one and Again resets. Both repeat tomorrow. Mastery begins at stage four.

## Implementation

- App Router pages use the shared layout in components/layout. The lesson route renders trusted MDX through a Server Component and passes it to an interactive reader.
- data/course.ts contains the ordered syllabus and reference links. data/labs.ts contains runnable examples, exercises and questions. data/projects.ts defines the six milestones.
- lib/progress.ts validates storage and backups. components/learning/store.ts reads the browser snapshot after hydration. Session time counts visible lesson time and pauses after five inactive minutes. Data stays in this browser profile. Export from Settings before switching devices. Notes may contain private text, so protect the exported JSON.
- To publish more days, add MDX and lab entries, register them in the lesson route, extend publication and schema bounds, and test old backups. Preserve IDs or migrate existing data before changing the order of lessons, questions or checklist items.
- tests/course.test.mjs verifies ordering, weekly alignment, review dates and the outputs of the forty-two examples. Run under multiple TZ values to check date boundaries.

See [the day-by-day curriculum](CURRICULUM.md) for the audit, learning goals, exercises, estimates and interview prompts. Use the dashboard to skip Python without awarding completions. The Projects page shows all six builds and their saved checklists. Find project days and saved notes through Roadmap filters. Revision prioritizes due cards last rated Again or Hard. Settings contains backups.

The original browser key is retained. Version 1 backups load through a migration that moves completed training, evaluation and token lessons to days 8–10 with their review dates and history. Older Day 1 cards retain their original questions. Notes on replaced self-study outlines may need checking because those topics have changed.
