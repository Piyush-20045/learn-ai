# AI/120 learning experience plan

**Starting point** — Topics lists the 120 days in order. Roadmap holds tasks, bookmarks and dates. The dashboard resumes a lesson. All days have a checkpoint and revision cards, 42 have guided labs, and six project checklists lead to a capstone.

All three phases are implemented. The checks and remaining limitations below are the handoff for future work.

## Phase 1 — Guide each study session

**Student goal** — Open the site, know exactly what to do first and return to the right step after a break.

1. Give the dashboard one primary action for the next session. Show the topic, its purpose, expected result, estimated time and any due revision. Respect the selected study path and daily time target.
2. Present the lesson as a short sequence. Review prerequisites, learn from the reference, build, check a failure, explain the result and save a takeaway. Use existing materials and keep longer walkthroughs optional.
3. Save the current step locally. Let learners split a longer task across sessions, revisit steps and finish explicitly. Schedule the two recall cards once.
4. Use the same progress on Dashboard, Topics and Roadmap. Make it easy to return from a lesson to its place in the sequence.

**Acceptance run** — A new learner starts Day 1. A learner who skips Python starts Day 8. Pause Day 10 after the tokenizer exercise, reload, resume and finish. Check a self-study day, a project day and the end of Day 120. Verify that restoring an older backup preserves notes, completion and revision history.

**Verified in the production build**

- Chrome at 1340 × 900 and 320 × 800, light and dark themes, keyboard step navigation and focus mode. Started Day 1, skipped to Day 8 and paused Day 10 during Build and after the exercise. Reloaded, returned through Topics and Roadmap, used the speaking timer, saved a takeaway and completed once.
- Checked a saved Day 20 project requirement, Day 43 self-study, the Day 120 portfolio link and a completed path. Verified a 15-minute target and due revision on the dashboard.
- Imported version 1 and earlier version 2 backups, including notes, completions, project evidence and revision history. An invalid step left existing data unchanged.
- All 22 tests passed under Asia/Kolkata and America/Los_Angeles, including all 42 Python examples. Lint, TypeScript and the production build passed.

**Handoff** — Progress saves the current step and steps advanced with Next. Estimates use the full duration of the current step. A learner can leave a Build note when stopping midway. Code files stay with the learner, and individual checkpoint rounds are temporary. Mobile checks used a narrow Chrome viewport. Resource curation and independent skill assessment remain in Phases 2 and 3.

## Phase 2 — Fill curriculum gaps and curate resources

**Student goal** — Know what to study, where to learn it and what to produce before moving on.

1. Audit each of the 16 topic groups against the six projects. For each extra study idea, identify whether it is a prerequisite, an optional extension or a gap that needs a short worked example.
2. Cover prerequisite gaps where they first matter. Prioritize Python environments and Git, NumPy and pandas, probability and vector math, training and validation, neural networks, Hugging Face, retrieval, LangChain, LangGraph, MCP and deployment. Distinguish introductory exposure from skills learners must demonstrate.
3. Give each day an explicit goal, prerequisite links, named subtopics, a primary source with a specific section to read, and one practical output. Add a short video or interactive alternative when it teaches the idea better. Verify links, runtime requirements and any costs.
4. Connect tasks to earlier work. For example, extend the Day 42 exact search baseline on Day 43. Have the learner measure recall and latency, explain the tradeoff and keep the results for the RAG project.

**Acceptance run** — Verify coverage across 120 days, check prerequisite ordering and open every new link. Follow one task per subject group from a clean setup. Run supplied examples and a failure case. A learner can identify the required output and how to check it without searching for instructions.

**Verified** — See the [16-group audit and acceptance record](phase-2-audit.md). All 120 routes returned their practical output. Checked the 116 distinct reading links, seven downloadable Python starters in separate environments, PDF extraction and the pgvector benchmark. The 25 course tests passed in Asia/Kolkata and America/Los_Angeles. Lint, TypeScript and the production build passed.

**Browser checks** — Tested keyboard navigation, both themes and a narrow 320 px viewport across the groups. Verified search, sliders, downloads and the Day 43 note on Day 59. Repeated the Phase 1 resume, completion and backup checks. The saved format, project checks and recall slots are unchanged.

**Handoff** — Local FastAPI rollback passed. Docker daemon access was denied, so the container build and rollout still need verification. Exercises and recorded examples are learning aids. Independent grading and evidence tracking belong to Phase 3.

## Phase 3 — Assess skills and prepare for interviews

**Student goal** — Demonstrate a skill independently, identify weak areas and explain engineering decisions in an interview.

1. Extend the existing checkpoints with short graded questions on concepts, output prediction and debugging. Explain each answer and offer targeted retries. Keep spoken responses self-assessed with a rubric for clarity, evidence and tradeoffs.
2. Add weekly practical assessments using a fresh input or seeded failure. Give each project a reproducible demo, a failure drill and a small rubric covering correctness, reliability and explanation.
3. Show skill evidence by subject. Distinguish lesson completion, recall, quiz performance and practical work. Link weak areas to a specific exercise. Show “not assessed” when evidence is missing.
4. Build mock interviews around the learner’s projects. Ask for a design decision, a measured result and a response to a changed constraint. Finish with a portfolio checklist and one priority for further practice.

**Acceptance run** — Exercise correct, incorrect, skipped and retried answers. Verify that opening a lesson or repeating a quiz cannot by itself award practical proficiency. Check one timed interview, one project failure and one full revision cycle after a backup restore.

**Implementation** — Practice in the sidebar shows separate evidence across the 16 subjects. Each Explain step includes a three-question quiz drawn from 124 graded questions. Questions keep their first and latest result, attempt count and last attempt time. An unanswered skip remains available for a targeted retry. Each weekly lab includes a numerical check, an observation and three self-assessed criteria. Day 39 adds an extra lab for local models. All six projects have their own failure drills, interview rounds and portfolio checks.

**Verified** — All 32 tests passed in Asia/Kolkata and America/Los_Angeles, including the 42 executable core examples and Day 20's malformed T9 replay. Lint, TypeScript and the production build passed. Chrome checks covered keyboard interaction, light and dark themes, desktop and a 320 px viewport.

- Exercised correct, incorrect, skipped and retried quiz answers. Verified that opening a lesson, completing it and replaying a quiz do not establish practical evidence.
- Submitted a failed numerical check, corrected it, saved an incomplete project rubric and retried the project successfully. Project completion remained independent.
- Advanced the browser clock through a two-minute interview round, resumed after a reload and checked the final practice priority and portfolio items.
- Exported, cleared and restored progress. Advanced both recall cards through days 1, 3, 7, 14, 30 and 60 with Good ratings. Verified saved practice data stayed unchanged. Checked older backups and rejection of malformed evidence.

**Limits** — Multiple-choice and numerical answers are machine-checked. The app does not execute learner code, verify the text of an observation or record speech. Practical claims and interview criteria are self-assessed. A retry replaces the last saved practical record. Active timers and unsaved work are temporary. The Phase 2 Docker verification gap remains open.

## Checks for each phase

Preserve day IDs, recall slot order and existing project evidence. Validate any new saved data and test migration using a prior backup. Run course tests, lint, TypeScript and the production build. Check keyboard access, narrow screens and both themes. Record what was verified and any remaining gaps before handing off.
