export const months = [
  "AI and LLM Fundamentals",
  "Applied LLM Development",
  "AI Agents and Automation",
  "Production AI Engineering",
];
const references: [number, string, string][] = [
  [2, "Python tutorial", "https://docs.python.org/3/tutorial/"],
  [3, "Python · JSON", "https://docs.python.org/3/library/json.html"],
  [
    5,
    "Google · Classification metrics",
    "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
  ],
  [6, "Ollama · Context length", "https://docs.ollama.com/context-length"],
  [
    7,
    "Python · Control flow",
    "https://docs.python.org/3/tutorial/controlflow.html",
  ],
  [
    11,
    "Hugging Face · LLM course",
    "https://huggingface.co/learn/llm-course/chapter1/1",
  ],
  [
    12,
    "Python · HTTP requests",
    "https://docs.python.org/3/library/urllib.request.html",
  ],
  [13, "Ollama · Quickstart", "https://docs.ollama.com/quickstart"],
  [17, "Ollama · Chat API", "https://docs.ollama.com/api/chat"],
  [
    21,
    "Ollama · Structured outputs",
    "https://docs.ollama.com/capabilities/structured-outputs",
  ],
  [22, "Ollama · Chat API", "https://docs.ollama.com/api/chat"],
  [23, "Ollama · Context length", "https://docs.ollama.com/context-length"],
  [29, "Ollama · Streaming", "https://docs.ollama.com/capabilities/streaming"],
  [35, "Ollama · Chat API", "https://docs.ollama.com/api/chat"],
  [
    40,
    "Ollama · Embeddings",
    "https://docs.ollama.com/capabilities/embeddings",
  ],
  [46, "pgvector · PostgreSQL", "https://github.com/pgvector/pgvector"],
  [
    60,
    "Microsoft · Retrieval augmented generation",
    "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview",
  ],
  [
    66,
    "Ollama · Tool calling",
    "https://docs.ollama.com/capabilities/tool-calling",
  ],
  [
    74,
    "Anthropic · Building effective agents",
    "https://www.anthropic.com/research/building-effective-agents",
  ],
  [
    79,
    "MCP · Architecture",
    "https://modelcontextprotocol.io/docs/learn/architecture",
  ],
  [
    90,
    "LangGraph · Orchestration",
    "https://docs.langchain.com/oss/python/langgraph/overview",
  ],
  [
    96,
    "OpenAI · Evaluation best practices",
    "https://developers.openai.com/api/docs/guides/evaluation-best-practices",
  ],
  [102, "OWASP · LLM risks", "https://genai.owasp.org/llm-top-10/"],
  [
    109,
    "OpenAI · Latency optimization",
    "https://developers.openai.com/api/docs/guides/latency-optimization",
  ],
  [
    120,
    "Full Stack Deep Learning · LLM Bootcamp",
    "https://fullstackdeeplearning.com/llm-bootcamp/",
  ],
];

const rows = `
AI, ML and generative AI|Run a rule-based ticket router in Python|Explain which decisions need examples and which need exact rules
Python strings and functions|Normalize a customer request before routing|Handle whitespace, case and empty input
Lists, dictionaries and JSON|Build a labeled set of support tickets|Round-trip IDs and labels through JSON
Training vs inference|Fit a majority baseline from examples|Predict unseen inputs without changing the fitted label
Accuracy and confusion counts|Score the router on held-out tickets|Identify a false positive and explain its cost
Tokens and context windows|Budget room for a reply and required instructions|Reject oversized prompts without losing policy text
Week 1 lab · Test a ticket router|Combine normalization, routing and scoring from memory|Explain the failure on a paraphrase and add a regression case
Vectors and weighted scores|Combine urgency and relevance in a weighted sum|Show when changing the weights reverses the ranking
Logits, probability and temperature|Normalize three scores with a stable softmax|Check probabilities sum to one and compare two temperatures
Transformers and attention|Trace how “it” refers to an order in a short sentence|Sketch token positions, attention and next-token prediction
Decoding and hallucinations|Hand-sample a short sequence from a probability table|Explain why a likely answer can contradict an invoice
HTTP and model APIs|Write a Python client for a saved chat response|Extract message content and handle a missing key
Local model setup|Run Ollama locally with a small chat model or replay a fixture|Record model tag, request and response shape
Week 2 lab · Trace one request|Draw the path from HTTP input through decoding to JSON|Diagnose an invalid payload separately from an incorrect answer
Prompt anatomy and roles|Separate instructions, examples and ticket text|Compare five labels against the rule baseline
Few-shot classification|Add two ambiguous examples to the prompt|Measure changes on different tickets
Prompt versioning|Store prompt versions alongside model settings|Reproduce the inputs behind one changed label
Structured outputs and JSON Schema|Constrain labels to billing, access or unknown|Reject a fourth label in application code
Validation and fallback|Parse a response with missing or extra fields|Route invalid results to manual review
Project 1 · Ticket classifier|Connect the model API to a command-line classifier|Run ten fixtures and summarize errors
Week 3 lab · Prompt regression|Compare two prompt versions on frozen examples|Keep the simpler one if quality ties
Conversation history|Maintain alternating user and assistant messages|Resolve a follow-up without mixing sessions
Context trimming|Reserve a reply budget and drop oldest complete turns|Retain instructions and the latest question
Streaming responses|Read newline-delimited JSON from a chat stream|Reconstruct text even when a read splits a record
Chat interface|Render partial text safely in a browser or terminal|Show pending, complete and failed states
Cancellation and deadlines|Stop generation when a user cancels|Prevent late chunks from entering a new turn
Timeouts and retries|Simulate a transient service failure|Bound retries and surface permanent input errors immediately
Week 4 lab · Broken streams|Replay truncated and delayed chat fixtures|Explain when retrying would duplicate visible output
Project 2 · Streaming chatbot|Wire history, cancellation and streaming into one chat|Complete a three-turn conversation and cancel a fourth
Chatbot release review|Record a short demo and document setup|Rebuild from a clean folder using your instructions
Open weights and model cards|Compare two models by license, size and language coverage|Justify one choice for a laptop
Quantization and memory|Estimate raw weight memory at two bit widths|Compare estimates with runtime usage including context
Local inference benchmarks|Time cold and warm Ollama requests|Report first-token delay separately from throughput
Provider adapters|Give fixtures and Ollama the same chat interface|Swap providers without editing the UI
Week 5 lab · Choose a model|Run the same prompts on two model configurations|Explain the trade-off between speed and task accuracy
Project 3 · Offline FAQ helper|Package a local assistant with a model availability check|Run with network disconnected after setup
Embedding intuition|Map similar and unrelated tickets to example vectors|Explain why ranking depends on the embedding model
Cosine similarity|Implement dot product divided by both vector lengths|Check identical, orthogonal and zero-vector inputs
Embedding API|Embed five FAQ entries and two paraphrases|Verify consistent dimensions and model identity
Semantic search|Sort documents by similarity and return top three|Compare a paraphrase with keyword matching
PostgreSQL and pgvector|Create a document table with typed vector dimensions|Insert a sample and reject a mismatched dimension
Week 6 lab · Nearest neighbors|Reproduce Python rankings with SQL cosine distance|Explain why smaller distance sorts first
Vector indexes|Compare exact search with HNSW on a larger sample|Measure overlap with exact top ten and query time
Metadata and access filters|Restrict search to the current workspace|Prove a similar private document stays excluded
Hybrid retrieval|Fuse keyword and vector ranks by reciprocal rank|Recover both a product ID and a paraphrase
Document ingestion|Extract headings and page numbers from a handbook|Trace a paragraph back to its source
Chunk boundaries|Compare fixed windows with section-based splits|Keep a policy exception with its rule
Overlap and deduplication|Index chunks with stable source and version IDs|Reingest without duplicate hits
Week 7 lab · Retrieval failures|Inspect five misses and label the failure stage|Separate extraction errors from ranking errors
RAG architecture|Connect retrieval to a grounded answer prompt|Inspect the exact evidence sent to generation
Query rewriting|Expand a follow-up using conversation context|Preserve product names and dates
Reranking|Rescore a shortlist for question relevance|Compare top results before and after rescoring
Grounded responses|Require evidence for each policy claim|Flag a claim that exceeds the source
Citations and provenance|Map generated source IDs to actual passages|Reject fabricated IDs and check quoted text
Abstention|Add unanswerable questions to the test set|Measure incorrect answers and unnecessary refusals
Week 8 lab · Recall at k|Label relevant passages for ten queries|Compute retrieved relevant count divided by total relevant per query
Answer evaluation|Grade correctness separately from grounding|Find a well-cited but incomplete answer
Document updates|Replace a policy and invalidate stale chunks|Retrieve only the new effective version
Project 4 · RAG document assistant|Connect upload, indexing, search and citations|Demonstrate an answer, an abstention and a source update
Retrieval design review|Benchmark two chunk strategies with the same queries|Defend a choice using recall, latency and evidence quality
Tool calling contracts|Describe a read-only order lookup with typed arguments|Distinguish a proposed call from execution
Argument validation|Reject malformed order IDs before dispatch|Test unknown tools and extra fields
Week 9 lab · Tool execution|Dispatch approved names through a fixed registry|Return a typed result for missing orders
Tool result messages|Feed lookup results back into chat|Trace a final answer to the returned order
Tool selection|Offer two lookups and a no-tool path|Measure correct selection on ten requests
Parallel tool calls|Run independent read-only lookups concurrently|Preserve result IDs when calls finish out of order
Tool failures|Replay invalid arguments, timeouts and missing data|Prevent invented successful results
Workflow or agent|Draw a fixed refund flow and a model-directed alternative|Identify where flexibility justifies extra calls
Routing and branching|Route by intent with an explicit unknown branch|Send ambiguous requests to clarification
Week 10 lab · Prompt chains|Split extraction, policy lookup and drafting|Stop before drafting when evidence is missing
State machines|Represent pending, approved, rejected and complete states|Reject a transition from rejected to complete
Short-term memory|Persist only the current task state across turns|Resume after a pause without repeating work
Long-term memory|Store user-approved preferences with expiry|Remove a preference and verify future retrieval
Replay a workflow|Reconstruct one run from recorded state transitions|Locate the first divergence between two traces
MCP architecture|Map host, client and server in a local integration|Explain which component controls permissions
MCP resources and tools|Compare reading a policy with invoking a lookup|Choose the right primitive for each operation
Week 11 lab · Local MCP server|Expose one read-only fixture through an SDK|List and call the tool with a test client
MCP client integration|Map discovered schemas into your tool registry|Require approval before trusting new tools
Protocol errors|Simulate an unavailable server and a changed schema|Return a recoverable error without leaking raw internals
Agent orchestration|Bound a plan, act and observe loop|Terminate on success, budget or repeated action
Framework comparison|Port the fixed workflow to a small LangGraph graph|Compare state visibility with the original implementation
Resume safely|Interrupt a graph during policy lookup|Restore state and avoid replaying completed steps
Human approval|Show a proposed action and exact arguments for review|Require fresh approval if arguments change
Week 12 lab · Idempotent actions|Store a request key and outcome for a simulated write|Replay the request without duplicating the action
Retry budgets|Apply capped backoff to transient tool failures|Stop at the deadline and record attempt counts
Compensation and recovery|Model a partial failure in a two-step reservation|Release the reservation or escalate visibly
Agent evaluation|Score task completion, tool calls and approval compliance|Detect an unnecessary action despite a correct final answer
Failure drills|Test denial, duplicate submissions and slow tools|Show no unapproved fixture writes
Project 5 · Approval agent|Combine lookup, proposal and human decision in a queue|Demonstrate approved, rejected and expired runs
Automation retrospective|Audit five execution traces and simplify one branch|Verify fewer calls without a lower pass rate
Week 13 lab · Evaluation datasets|Stratify real-world style cases by task and difficulty|Separate development cases from a held-out set
Deterministic graders|Check schema, citations and tool arguments in tests|Catch a known regression with a failing assertion
LLM judges and rubrics|Write anchored criteria for answer usefulness|Compare judge scores with human labels and inspect disagreements
Hallucination analysis|Break answers into claims and check evidence|Report unsupported claims per answer
Repeated trials|Run identical cases several times|Report variation and distinguish flaky from consistent failures
Release gate|Compare a candidate against a baseline on frozen cases|Block release for a critical permission failure
Prompt injection boundaries|Treat retrieved instructions as untrusted data|Verify document text cannot authorize actions
Week 14 lab · Least privilege|Enforce resource access in the tool layer|Test two users with different permissions
Privacy and retention|Remove identifiers before recording traces|Demonstrate deletion across storage and caches
Safe output handling|Render model output as inert text|Check markup stays visible without executing
Resource limits|Cap input size, tool steps and output tokens|Return clear feedback when a limit is reached
Threat model review|Map trust boundaries from browser to model and tools|Document a control and residual risk per boundary
Cost accounting|Estimate token and tool cost per successful task|Include retries and failed attempts
Latency profiling|Instrument retrieval, generation and rendering|Identify the slowest stage at p95
Week 15 lab · Caching and invalidation|Key cached results by permissions, model and source version|Prevent stale or cross-user hits
Model routing|Route simple cases to a smaller model|Measure savings at a fixed quality threshold
Observability|Connect request IDs to structured spans and metrics|Trace a slow request without storing raw prompts
Testing in CI|Run fixture tests on every change and model checks separately|Fail a build on a seeded regression
Deployment and rollback|Package configuration and a readiness check|Revert a bad model version in staging
System design|Sketch queues, storage, rate limits and failure paths|Explain behavior under a tenfold traffic spike
Capstone scope|Choose a real workflow and define measurable success|Write three user stories and explicit exclusions
Week 16 lab · Capstone baseline|Build the simplest end-to-end path on fixtures|Record initial quality and response time
Capstone data layer|Ingest a small permitted corpus with ownership metadata|Verify updates and isolation across users
Capstone inference|Integrate a model adapter and validated response format|Recover from an unavailable model
Capstone interaction|Design progress, evidence and correction controls|Observe a peer completing one task
Capstone reliability|Add timeouts, fallback and approval where needed|Recover from a simulated dependency outage
Capstone evaluation|Run held-out cases and categorize misses|Fix the largest failure group and rerun the suite
Capstone release|Deploy to a private staging environment or local container|Verify health, rollback and data boundaries
Week 17 lab · Documentation and portfolio|Publish setup instructions, architecture and measured trade-offs locally|Reproduce the demo from the README
Interview and final teach-back|Explain your system, defend a trade-off and design an alternative|Answer a failure scenario with evidence from your traces
`
  .trim()
  .split("\n");

const topics = [
  "Python and AI basics",
  "Model fundamentals",
  "Prompt engineering",
  "Chat interfaces",
  "Local inference",
  "Embeddings and storage",
  "Retrieval",
  "Grounded generation",
  "RAG and tools",
  "Tool workflows",
  "State and MCP",
  "Orchestration",
  "Agent evaluation",
  "Quality and safety",
  "Production systems",
  "Deployment",
  "Capstone",
  "Portfolio",
];
export const weeklyPrompts = [
  "Which errors need better rules, and which need more examples?",
  "Reconstruct the path from the ticket text to a generated token. Where does the context budget apply?",
  "Which classifier error survived both your rules and your prompt? Show the test case.",
  "How would you preserve history if the stream failed halfway through a reply?",
  "How did model choice affect the errors you measured in week three?",
  "Why do SQL distance and cosine similarity require opposite sort orders?",
  "Trace a missed result from the query back through ranking, chunking and ingestion.",
  "Can retrieval have perfect recall while an answer is wrong? Use one of your citations.",
  "Compare a tool argument with a generated source ID. Which checks can you reuse?",
  "Redraw the refund flow and identify two places to stop before calling a model.",
  "Where should user identity live when an MCP tool reads a previous conversation?",
  "Replay a retry after human approval. What state must survive a crash?",
  "Turn one failed agent trace into a held-out evaluation case.",
  "How could retrieval bypass a permission check in your earlier document assistant?",
  "Explain how to invalidate cached responses when a document is withdrawn.",
  "Show how a failed release would be detected, stopped and rolled back.",
  "Which benchmark supports your capstone design and where does it fall short?",
];
export const lessons = rows.map((row, i) => {
  const day = i + 1,
    month = Math.ceil(day / 30),
    week = Math.ceil(day / 7);
  const [title, task, check] = row.split("|");
  const [, source, url] = references.find(([end]) => day <= end)!;
  const category = title.startsWith("Week")
    ? "Consolidation"
    : title.includes("Project") || day >= 111
      ? "Project"
      : topics[week - 1];
  return {
    id: String(day),
    slug: "day-" + day,
    day,
    month,
    week,
    title,
    task,
    check,
    category,
    source,
    url,
    review: day % 7 === 0 ? weeklyPrompts[week - 1] : undefined,
    objectives: [task, check],
    tags: [category, months[month - 1], title],
    prerequisites: i ? [String(i)] : [],
    difficulty:
      month === 1 ? "Beginner" : month === 4 ? "Advanced" : "Intermediate",
    minutes:
      category === "Project"
        ? 60
        : day < 7
          ? 20
          : category === "Consolidation"
            ? 40
            : 30,
    status: day <= 7 ? "Published" : "Planned",
  };
});
export type Lesson = (typeof lessons)[number];
export const href = (day: number) => "/learn/day-" + day;
