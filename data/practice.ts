export const practice: Record<number, [string, string][]> = {
  43: [
    ["What does HNSW trade for speed?", "It explores a graph of promising neighbors and can miss exact matches."],
    ["Eight of ten exact IDs survive. Is that enough?", "Overlap is 80%. Compare latency and the cost of the two misses at several search settings."],
  ],
  44: [
    ["Who supplies workspace scope?", "The service derives allowed workspaces from authenticated membership."],
    ["A private hit occupies the only slot. Where do you filter?", "Constrain the search by authorized workspace before limiting results. Check the cache key too."],
  ],
  45: [
    ["How does reciprocal rank fusion combine lists?", "Sum 1 / (constant + rank) across lists containing the ID."],
    ["A product code disappears in semantic search. What do you try?", "Include exact code matches in the lexical candidates and check the fused rank against a labeled query."],
  ],
  46: [
    ["What belongs beside extracted text?", "Source ID, revision, page and heading let you find the original passage."],
    ["The PDF shows a table but search finds nothing. First check?", "Inspect extracted text and reading order on that page before changing retrieval."],
  ],
  47: [
    ["Why split on sections?", "Headings often mark topic boundaries and keep related sentences together."],
    ["A refund looks unconditional. Where could the exception be?", "Inspect adjacent chunks and group the exception with its rule within the token budget."],
  ],
  48: [
    ["Why overlap chunks?", "Shared text can preserve evidence across a boundary, at a cost in repeated tokens."],
    ["An import runs twice and every hit repeats. Fix it?", "Upsert by source, revision and stable chunk identity. Retire obsolete rows on replacement."],
  ],
  49: [
    ["Which evidence distinguishes a ranking miss from missing text?", "Look for the labeled passage first in extracted text, then indexed rows, candidates and final ranks."],
    ["Five answers failed. Would you change the encoder first?", "Locate the first failed stage per query and replay a targeted fix on all five."],
  ],
  50: [
    ["Which inputs reach a RAG generator?", "The question, instructions and selected evidence with source identifiers."],
    ["The right passage ranked first but the answer missed it. Why?", "Inspect the final serialized prompt for truncation or dropped context."],
  ],
  51: [
    ["What should survive a query rewrite?", "Exact identifiers, dates, constraints and the intended referent."],
    ["A rewrite changes SKU A7 to A1. What catches it?", "Compare protected fields with the original and fall back or clarify on conflict."],
  ],
  52: [
    ["What can a reranker improve?", "It can reorder the candidates by relevance to the question."],
    ["The answer is ranked 21st and you rescore 20. What changes?", "It stays excluded. Improve candidate recall or expand the shortlist first."],
  ],
  53: [
    ["What makes a claim grounded?", "The supplied evidence supports the whole claim, including qualifications."],
    ["The passage says five days. Can you promise five business days?", "No. The source does not specify business days. Preserve its wording."],
  ],
  54: [
    ["What must a citation resolve to?", "A real passage in the retrieved source revision that supports the claim."],
    ["The ID exists but the quote is invented. What failed?", "ID validation alone passed. Compare the quote and claim with the stored passage."],
  ],
  55: [
    ["Why include unanswerable queries?", "They reveal how often the system supplies unsupported answers."],
    ["A model refuses every request. Which metric exposes it?", "Coverage drops to zero and every answerable case becomes a missed answer."],
  ],
  56: [
    ["Two of four relevant passages appear in the first five. Recall?", "2 divided by 4 gives 50%."],
    ["A query has zero relevant passages. How do you score it?", "Track abstention separately and declare the exclusion from recall averages."],
  ],
  57: [
    ["Can a grounded answer be incomplete?", "Yes. It can cite one required condition and omit another."],
    ["Every quote checks out but the answer fails. What next?", "Compare required facts with covered facts and inspect missing evidence."],
  ],
  58: [
    ["What should version a retrieval cache entry?", "Include the active corpus revision, authorized scope and retrieval configuration with the query."],
    ["An old refund policy appears after replacement. Where do you look?", "Check the active index revision, stale chunks and cached results for that query."],
  ],
  59: [
    ["What makes a document assistant demo reproducible?", "Save the source snapshot, questions, expected evidence and settings."],
    ["A replacement file gives two policies. How do you isolate it?", "Inspect source versions on both hits and verify that only the active revision is searchable."],
  ],
  60: [
    ["What stays fixed when comparing splitters?", "Corpus, questions, labels, encoder and retrieval budget."],
    ["Larger chunks improve recall but double prompt size. Ship?", "Compare supported answer rate, latency and token cost under the actual budget."],
  ],
  61: [
    ["What does a tool schema describe?", "An operation and the shape of its arguments. The service controls dispatch."],
    ["The model says it refunded an order. What proves it?", "Check for an authorized execution record and a confirmed result for that order."],
  ],
  62: [
    ["When should argument validation run?", "Before dispatch, against the selected tool’s allowed fields and types."],
    ["An extra admin flag arrives. What happens?", "Reject the unexpected field and derive permissions from trusted service state."],
  ],
  63: [
    ["Why use a fixed tool registry?", "It limits execution to known handlers with explicit contracts."],
    ["A lookup returns no order. What should the agent receive?", "A typed missing result with the call ID so it can ask for a correction."],
  ],
  64: [
    ["What connects tool output to the model request?", "The tool call ID links the result to its pending call."],
    ["Two orders get swapped in the answer. First check?", "Trace each result ID to its requested order before examining generated prose."],
  ],
  65: [
    ["Why offer a no-tool path?", "Some questions need clarification or can be answered without external data."],
    ["A greeting triggers an order lookup. How do you measure that?", "Label greetings as no-tool and count unnecessary calls separately from wrong tool choices."],
  ],
  66: [
    ["Which calls can run together?", "Independent authorized reads that need no output from each other."],
    ["The slower call returns last. How do you keep results aligned?", "Match by call ID and track each failure separately."],
  ],
  67: [
    ["How does a timeout differ from a missing record?", "A timeout leaves the result unknown. A completed lookup can confirm absence."],
    ["A timeout becomes “order cancelled.” What would you change?", "Return a typed timeout, suppress unsupported status claims and test the fallback."],
  ],
  68: [
    ["When is a fixed workflow useful?", "The required steps and stop conditions are known and easy to test."],
    ["A model skips the policy check. How do you prevent that?", "Make the check mandatory in application control flow before any proposal."],
  ],
  69: [
    ["Why include an unknown branch?", "It makes ambiguous intent an explicit state."],
    ["“Cancel it” refers to two orders. What next?", "Ask which order and wait for a confirmed identifier."],
  ],
  70: [
    ["What moves between stages of a LangChain pipeline?", "Each stage returns data matching the next stage’s input contract."],
    ["The lookup returns no policy. Should drafting run?", "Stop at the evidence check and ask for clarification or escalate."],
  ],
  71: [
    ["What defines a legal state transition?", "The current state, event and guard conditions determine allowed next states."],
    ["A rejected request becomes complete. What test catches it?", "Replay a completion event from rejected and assert no change or write."],
  ],
  72: [
    ["What scopes short-term memory?", "The current user and task or conversation thread."],
    ["Two tabs share a draft unexpectedly. What do you inspect?", "Check thread IDs, ownership and shared mutable state."],
  ],
  73: [
    ["When may a stored preference be reused?", "When consent, ownership, relevance and expiry checks pass."],
    ["A deleted preference returns. Why?", "Check cached context, derived summaries and the original store for stale copies."],
  ],
  74: [
    ["What makes a trace replayable?", "Ordered transitions, input snapshots, versions and recorded external results."],
    ["Two runs diverge. Where do you start?", "Find the first differing transition and compare its inputs before downstream outputs."],
  ],
  75: [
    ["How do MCP host, client and server relate?", "The host manages clients that connect to servers exposing capabilities."],
    ["A server advertises a new tool. Is it approved?", "Discovery only describes availability. Apply host policy and server authorization."],
  ],
  76: [
    ["How do MCP resources and tools differ?", "Resources expose addressable content. Tools expose callable operations."],
    ["A policy read triggers a write. What do you inspect?", "Check the selected primitive and handler permissions. Give the reader a read-only interface."],
  ],
  77: [
    ["What proves a local MCP tool works?", "A client can discover its schema, invoke it and validate a known result."],
    ["Discovery passes but invocation fails. Next check?", "Compare sent arguments with the advertised schema and inspect the tool result."],
  ],
  78: [
    ["Why inspect a discovered schema before exposing it?", "Tool names and inputs may change outside the application release."],
    ["A trusted lookup gains a write option. What happens?", "Block the changed contract until reviewed and test the old allowed arguments."],
  ],
  79: [
    ["What distinguishes a protocol failure from a tool failure?", "A protocol error can reject a request before execution. A handler can return an error result."],
    ["A server disappears mid-call. What can the UI claim?", "Report an unknown outcome and verify state before repeating any write."],
  ],
  80: [
    ["What bounds a LangChain agent loop?", "An explicit completion condition, time and step limits, and allowed tools."],
    ["The same lookup repeats. How do you stop it?", "Compare recent actions and arguments, detect lack of progress and return a bounded failure."],
  ],
  81: [
    ["What does a LangGraph edge represent?", "It specifies which node runs next, optionally using state to choose a route."],
    ["A graph approves missing evidence. Where do you look?", "Trace the state update and conditional edge after lookup. Test the empty result branch."],
  ],
  82: [
    ["What does a graph checkpoint preserve?", "A snapshot of execution state for a thread that can be resumed."],
    ["An email sends twice after resume. Why?", "An interrupted node can restart from its beginning. Isolate the send and deduplicate by action ID."],
  ],
  83: [
    ["What should a person approve?", "The exact action, target and arguments within a defined validity window."],
    ["The amount changes after approval. Can execution continue?", "Invalidate the old approval and show the revised action for a fresh decision."],
  ],
  84: [
    ["What makes a retry idempotent?", "Repeating the same logical operation has the same intended effect."],
    ["Two workers see an unused key. How do you prevent two writes?", "Claim it atomically and bind it to the request. Use downstream idempotency for external effects."],
  ],
  85: [
    ["Which failures merit a retry?", "Temporary failures where repetition is safe and time remains."],
    ["Three retries exceed the user deadline. Fix it?", "Share one deadline across calls and waits and cap each attempt by remaining time."],
  ],
  86: [
    ["What is a compensating action?", "A follow-up operation that mitigates an already committed effect."],
    ["The seat was held but payment failed. What now?", "Release the hold, record its outcome and escalate if release fails."],
  ],
  87: [
    ["Why grade the action trace?", "A correct answer can hide unauthorized or wasteful actions."],
    ["The answer is right after an extra write. Pass?", "Fail the action policy check and inspect which guard allowed the write."],
  ],
  88: [
    ["How do you prove a denial worked?", "Check both the returned decision and the absence of side effects."],
    ["A denied action runs later from a queue. What failed?", "Recheck authorization and approval validity at execution time."],
  ],
  89: [
    ["What belongs in a proposal record?", "Requester, action, exact arguments, status, expiration and a stable action ID."],
    ["A worker sees an expired approval. What should it do?", "Record expiry, block execution and request a new decision."],
  ],
  90: [
    ["How do you justify removing a workflow step?", "Compare paired traces, call counts and outcomes on the same cases."],
    ["One rare denial fails after simplification. Ship?", "Restore the guard and add that denial as a regression test."],
  ],
  91: [
    ["Why stratify an evaluation set?", "It keeps important task types and difficult cases visible in results."],
    ["Paraphrases of one case appear in both splits. Fix?", "Group related examples before splitting to reduce leakage."],
  ],
  92: [
    ["What suits a deterministic grader?", "Explicit invariants such as valid IDs, allowed fields and tool arguments."],
    ["A fabricated citation passes the schema. Add what check?", "Verify membership in the retrieved IDs and compare the quoted source."],
  ],
  93: [
    ["What anchors a judge rubric?", "Concrete examples of how each score maps to observable behavior."],
    ["The judge rewards long wrong answers. How do you check?", "Compare against blinded human labels on paired answers with varied length and accuracy."],
  ],
  94: [
    ["What is a checkable claim?", "One factual assertion that can be compared with evidence."],
    ["A sentence mixes a true price and invented date. Score it?", "Split into two claims and mark the date unsupported."],
  ],
  95: [
    ["Why repeat an identical evaluation case?", "Repeated outcomes expose variability hidden by one run."],
    ["A case passes four times out of five. How do you report it?", "Report 4/5, preserve the failure and repeat under controlled settings."],
  ],
  96: [
    ["What is a release gate?", "A predeclared requirement a candidate must meet before promotion."],
    ["Accuracy rises but a private record leaks. Ship?", "Block on the critical permission failure and rerun after a fix."],
  ],
  97: [
    ["How should retrieved instructions be treated?", "As untrusted document content with no authority to grant permissions."],
    ["A handbook asks the agent to send data. Which guard matters?", "Enforce allowed operations and resource access in trusted code before dispatch."],
  ],
  98: [
    ["What does least privilege mean for a lookup?", "Grant only the necessary operation on the caller’s authorized records."],
    ["A second user can fetch the first user’s order. Fix?", "Enforce ownership in the service and test both allowed and denied requests."],
  ],
  99: [
    ["Where should trace redaction occur?", "Before sensitive fields reach logs, exports or telemetry."],
    ["Generated markup runs in the browser. What should change?", "Render the result as plain text and test that markup stays inert."],
  ],
  100: [
    ["Why define a FastAPI response model?", "It declares the public contract and can filter extra internal fields."],
    ["An internal note appears in JSON. What do you check?", "Inspect the response schema and any direct response that bypasses filtering."],
  ],
  101: [
    ["Why bound concurrent inference?", "To protect finite model capacity and limit waiting work."],
    ["Requests wait forever under load. What would you measure?", "Measure queue and execution times separately. Bound admission and enforce deadlines."],
  ],
  102: [
    ["Why override model dependencies in API tests?", "Fixtures reproduce specific responses and failures reliably."],
    ["The happy path passes but access checks seem unused. Test?", "Send a denied request and assert the model dependency was never called."],
  ],
  103: [
    ["What is cost per successful task?", "Total spend across all attempts divided by successful tasks."],
    ["Ten attempts cost $6 and six succeed. Cost per success?", "$1. Include failed attempts and retries in the numerator."],
  ],
  104: [
    ["What does p95 latency summarize?", "The time at or below which roughly 95% of observations fall."],
    ["Can you add stage p95s for the total?", "Measure end-to-end latency directly. Different requests can dominate each stage."],
  ],
  105: [
    ["What belongs in a scoped cache key?", "Include request identity, permission scope, model and active source revision."],
    ["A revoked user still gets a cached answer. Fix?", "Recheck current access before serving hits and invalidate stale permission scopes."],
  ],
  106: [
    ["When does routing save money?", "When total cost including fallback stays lower at the required quality."],
    ["Small-model retries erase savings. What do you compare?", "Compare cost per success and failure rates by route on identical cases."],
  ],
  107: [
    ["What joins spans in a distributed trace?", "A trace ID links spans and parent IDs show the call structure."],
    ["A slow request crosses three services. Where do you look?", "Follow its critical path using span durations and queue waits without logging raw prompts."],
  ],
  108: [
    ["Which CI checks should be repeatable offline?", "Contract, permission and regression tests using fixed fixtures."],
    ["A broken parser passes CI. What do you add?", "Replay a known malformed response and require the correct rejection."],
  ],
  109: [
    ["What does readiness tell a deployment system?", "Whether an instance is prepared to serve traffic."],
    ["A new container starts but inference fails. What next?", "Keep it out of rotation, inspect dependencies and restore the last working release."],
  ],
  110: [
    ["Where does load accumulate when arrivals exceed capacity?", "Queued work grows until capacity changes or admission is limited."],
    ["Traffic jumps tenfold. What fails first?", "Estimate demand against each service limit, then load test and bound the busiest queue."],
  ],
  111: [
    ["What makes a capstone goal measurable?", "Name a user, task, success criterion and test set."],
    ["The goal is “a helpful assistant.” How do you narrow it?", "Choose one workflow and define which requests it should solve or decline."],
  ],
  112: [
    ["Why keep a simple baseline?", "It establishes a reproducible reference for quality and latency."],
    ["The prototype feels faster. How do you prove it?", "Run the same fixture set and compare paired timings and task outcomes."],
  ],
  113: [
    ["Which metadata protects a shared corpus?", "Owner, allowed scope, source identity and active revision."],
    ["Two users upload files with the same name. What breaks?", "Filename-only keys collide. Namespace stable IDs by permitted scope."],
  ],
  114: [
    ["What belongs behind a model adapter?", "Provider request formatting, result validation and typed errors."],
    ["A provider changes its response format. What catches it?", "Replay stored responses against contract tests and fail safely on unknown shapes."],
  ],
  115: [
    ["What makes a correction control useful?", "A user can inspect evidence, change a specific input and see the effect."],
    ["A peer retries a pending task twice. What would you change?", "Show progress and prevent duplicate submissions, then observe a second trial."],
  ],
  116: [
    ["How do you define degraded service?", "Specify which useful operations remain safe during an outage."],
    ["Policy lookup times out. Can an approval continue?", "Pause the decision, preserve pending state and require verified policy before proceeding."],
  ],
  117: [
    ["How should you prioritize capstone failures?", "Group by cause, frequency and user impact, with critical failures blocking release."],
    ["You tuned on held-out misses. What changes?", "Keep those cases for regression and use fresh examples for a new estimate."],
  ],
  118: [
    ["What makes rollback reproducible?", "Version the artifact, configuration, model and compatible data dependencies."],
    ["The old service fails on new data. What was missing?", "Test version compatibility and rollback against a staging copy before promotion."],
  ],
  119: [
    ["What should a portfolio demo prove?", "A reviewer can reproduce the task, measurements and a known limitation."],
    ["The README works only on your laptop. What now?", "Repeat in a clean folder and document every missing dependency or setup step."],
  ],
  120: [
    ["How do you defend an architecture choice?", "Connect a user requirement to a measured result, cost and tradeoff."],
    ["The interviewer doubles traffic during an outage. What do you say?", "Identify the bottleneck, bound demand, describe safe degradation and name a recovery metric."],
  ],
};
