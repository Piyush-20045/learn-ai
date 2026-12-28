export const months = [
  "AI and LLM Fundamentals",
  "Applied LLM Development",
  "AI Agents and Automation",
  "Production AI Engineering",
];
const references: [number, string, string][] = [
  [
    1,
    "Python \u00b7 Getting started",
    "https://docs.python.org/3/tutorial/introduction.html",
  ],
  [
    2,
    "Python \u00b7 Control flow",
    "https://docs.python.org/3/tutorial/controlflow.html",
  ],
  [3, "Python \u00b7 JSON", "https://docs.python.org/3/library/json.html"],
  [
    4,
    "Python \u00b7 Files",
    "https://docs.python.org/3/tutorial/inputoutput.html",
  ],
  [
    5,
    "Python \u00b7 Exceptions",
    "https://docs.python.org/3/tutorial/errors.html",
  ],
  [
    6,
    "Python \u00b7 Unit testing",
    "https://docs.python.org/3/library/unittest.html",
  ],
  [
    7,
    "Python \u00b7 Environments",
    "https://docs.python.org/3/library/venv.html",
  ],
  [
    8,
    "Hugging Face \u00b7 LLM course",
    "https://huggingface.co/learn/llm-course/chapter1/1",
  ],
  [
    9,
    "Google \u00b7 Classification metrics",
    "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
  ],
  [
    10,
    "Hugging Face \u00b7 Tokenization",
    "https://huggingface.co/docs/transformers/tokenizer_summary",
  ],
  [11, "Attention Is All You Need", "https://arxiv.org/abs/1706.03762"],
  [
    12,
    "Hugging Face \u00b7 Transformers",
    "https://huggingface.co/learn/llm-course/chapter1/4",
  ],
  [13, "Ollama \u00b7 Chat API", "https://docs.ollama.com/api/chat"],
  [14, "Ollama \u00b7 Quickstart", "https://docs.ollama.com/quickstart"],
  [15, "Hugging Face · Chat templates", "https://huggingface.co/docs/transformers/chat_templating"],
  [16, "Zhao et al. · Few-shot classification", "https://arxiv.org/abs/2102.09690"],
  [17, "Ollama · Chat API", "https://docs.ollama.com/api/chat"],
  [18, "Ollama · Structured outputs", "https://docs.ollama.com/capabilities/structured-outputs"],
  [19, "JSON Schema · Objects", "https://json-schema.org/understanding-json-schema/reference/object"],
  [
    20,
    "Ollama \u00b7 Structured outputs",
    "https://docs.ollama.com/capabilities/structured-outputs",
  ],
  [21, "scikit-learn · Common pitfalls", "https://scikit-learn.org/stable/common_pitfalls.html"],
  [22, "Ollama \u00b7 Chat API", "https://docs.ollama.com/api/chat"],
  [
    23,
    "Ollama \u00b7 Context length",
    "https://docs.ollama.com/context-length",
  ],
  [24, "Ollama · Streaming API", "https://docs.ollama.com/api/streaming"],
  [25, "Python · Printing and flushing", "https://docs.python.org/3/library/functions.html#print"],
  [26, "Python · Task cancellation", "https://docs.python.org/3/library/asyncio-task.html"],
  [27, "HTTP · Retry-After", "https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.3"],
  [28, "Ollama · Stream errors", "https://docs.ollama.com/api/errors"],
  [
    29,
    "Ollama \u00b7 Streaming",
    "https://docs.ollama.com/capabilities/streaming",
  ],
  [30, "Python · Async task cancellation", "https://docs.python.org/3/library/asyncio-task.html"],
  [31, "Ollama · Embeddings", "https://docs.ollama.com/capabilities/embeddings"],
  [32, "scikit-learn · Cosine similarity", "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html"],
  [33, "Ollama · Embed API", "https://docs.ollama.com/api/embed"],
  [34, "Ollama · Semantic search", "https://docs.ollama.com/capabilities/embeddings"],
  [35, "scikit-learn · Decision thresholds", "https://scikit-learn.org/stable/modules/classification_threshold.html"],
  [
    36,
    "Ollama · Structured outputs",
    "https://docs.ollama.com/capabilities/structured-outputs",
  ],
  [37, "Qwen · 2B model card", "https://huggingface.co/Qwen/Qwen3.5-2B"],
  [38, "llama.cpp · Quantization", "https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md"],
  [39, "Ollama · Usage metrics", "https://docs.ollama.com/api/usage"],
  [40, "PostgreSQL · Constraints", "https://www.postgresql.org/docs/current/ddl-constraints.html"],
  [44, "pgvector · Indexes and filtering", "https://github.com/pgvector/pgvector"],
  [45, "Microsoft · Reciprocal rank fusion", "https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking"],
  [48, "LangChain · Text splitters", "https://docs.langchain.com/oss/python/integrations/splitters/index"],
  [52, "LangChain · Retrieval", "https://docs.langchain.com/oss/python/langchain/retrieval"],
  [
    60,
    "Microsoft \u00b7 Retrieval augmented generation",
    "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview",
  ],
  [61, "LangChain · Overview", "https://docs.langchain.com/oss/python/langchain/overview"],
  [65, "LangChain · Tools", "https://docs.langchain.com/oss/python/langchain/tools"],
  [
    66,
    "Ollama \u00b7 Tool calling",
    "https://docs.ollama.com/capabilities/tool-calling",
  ],
  [68, "Anthropic · Workflows and agents", "https://www.anthropic.com/research/building-effective-agents"],
  [70, "LangChain · Overview", "https://docs.langchain.com/oss/python/langchain/overview"],
  [
    74,
    "Anthropic \u00b7 Building effective agents",
    "https://www.anthropic.com/research/building-effective-agents",
  ],
  [
    79,
    "MCP \u00b7 Architecture",
    "https://modelcontextprotocol.io/docs/learn/architecture",
  ],
  [80, "LangChain · Agents", "https://docs.langchain.com/oss/python/langchain/agents"],
  [81, "LangGraph · Overview", "https://docs.langchain.com/oss/python/langgraph/overview"],
  [83, "LangGraph · Interrupts", "https://docs.langchain.com/oss/python/langgraph/interrupts"],
  [
    90,
    "LangGraph \u00b7 Orchestration",
    "https://docs.langchain.com/oss/python/langgraph/overview",
  ],
  [
    96,
    "OpenAI \u00b7 Evaluation best practices",
    "https://developers.openai.com/api/docs/guides/evaluation-best-practices",
  ],
  [99, "OWASP \u00b7 LLM risks", "https://genai.owasp.org/llm-top-10/"],
  [102, "FastAPI \u00b7 Tutorial", "https://fastapi.tiangolo.com/tutorial/"],
  [106, "OpenAI · Latency optimization", "https://developers.openai.com/api/docs/guides/latency-optimization"],
  [107, "OpenTelemetry · Traces", "https://opentelemetry.io/docs/concepts/signals/traces/"],
  [108, "GitHub Actions", "https://docs.github.com/en/actions"],
  [109, "Docker · Getting started", "https://docs.docker.com/get-started/"],
  [
    120,
    "Full Stack Deep Learning \u00b7 LLM Bootcamp",
    "https://fullstackdeeplearning.com/llm-bootcamp/",
  ],
];
const rows = `
Python setup, values and branching|Run a script that labels a support ticket using a condition|Trace variables and distinguish a string from a Boolean
Functions and clean text|Normalize requests with a reusable function|Handle blank input and preserve original IDs
Lists, dictionaries and JSON|Round-trip a labeled ticket collection through JSON|Detect duplicate identifiers and distinguish text from parsed objects
Files and iteration|Read newline-delimited JSON one ticket at a time|Keep source line numbers and count valid records
Validation and exception handling|Separate malformed JSON from missing or invalid fields|Quarantine bad rows without hiding unexpected failures
Unit tests and edge cases|Write tests for a ticket classifier using unittest|Reproduce a false match before fixing the rule
Week 1 lab · Ticket router and Python checkpoint|Combine parsing, normalization and routing in a fresh environment|Pass unseen cases and explain a failed prediction
AI, ML and training vs inference|Fit a majority classifier and compare it with hand-written rules|Explain what changes during fitting and how generation differs
Evaluation and confusion counts|Score predictions on held-out tickets|Compute billing precision and recall and justify an error tradeoff
Tokenization and context windows|Budget instructions, history and output using measured token counts|Trim old turns without losing required information
Attention and transformers|Trace one masked attention head using small vectors|Explain how a token combines earlier context without seeing the future
LLMs, decoding and hallucinations|Convert example logits into next-token probabilities|Compare temperatures and show why likelihood cannot verify a fact
HTTP and model APIs|Serialize chat messages and parse a recorded response|Handle a missing field and distinguish transport failures from bad answers
Week 2 lab · Local inference with Ollama|Send a chat request to a local model or replay an offline response|Trace the request through tokenization, generation and parsing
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
Embeddings and semantic similarity|Map FAQ questions and answers into a shared vector space|Compare a paraphrase with an unrelated question
Cosine similarity|Compute normalized dot products for three vectors|Check orthogonal, identical and zero-vector inputs
Local embedding API|Embed a versioned collection of FAQs with Ollama|Detect mismatched dimensions and model versions
Exact semantic search|Rank FAQs by cosine similarity and return top three|Compare results with a keyword baseline on paraphrases
Week 5 lab · Retrieval diagnostics|Label relevant IDs before tuning the search threshold|Identify a false match and an unanswered query
Project 3 · Offline FAQ helper|Connect local retrieval to a small chat model with a no-match fallback|Demonstrate an offline answer and a refusal
Open weights and model choice|Compare model cards, licenses and context requirements|Justify a local model choice for a laptop
Quantization and memory|Estimate raw memory at two bit widths then measure usage|Explain overhead from context and runtime state
Local inference benchmarks|Run cold and warm requests on the FAQ helper|Compare first-token delay, throughput and answer quality
SQL for vector storage|Create document and passage tables with foreign keys|Join a hit to its source and enforce unique passage IDs
PostgreSQL and pgvector|Create a document table with typed vector dimensions|Insert a sample and reject a mismatched dimension
Week 6 lab · Nearest neighbors|Reproduce Python rankings with SQL cosine distance|Explain why smaller distance sorts first
Vector indexes|Compare exact search with HNSW on 10,000 seeded vectors using the same 20 queries|Check the query plan and report mean top-ten overlap, build time and search latency
Metadata and access filters|Create two workspaces with similar documents and scope search to the signed-in user|Repeat the query as both users and verify that cached results respect permissions
Hybrid retrieval|Fuse keyword and vector ranks by reciprocal rank|Recover both a product ID and a paraphrase
Document ingestion|Extract headings and page numbers from a handbook|Trace a paragraph back to its source
Chunk boundaries|Compare fixed windows with section-based splits|Keep a policy exception with its rule
Overlap and deduplication|Index chunks with stable source and version IDs|Reingest without duplicate hits
Week 7 lab · Retrieval failures|Trace five misses through extraction, splitting, indexing, retrieval and reranking|Identify the first failing stage for each miss and replay one fix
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
LangChain tool contracts|Define a read-only order lookup with typed arguments using a LangChain tool|Distinguish a proposed call from execution
Argument validation|Reject malformed order IDs before dispatch|Test unknown tools and extra fields
Week 9 lab · Tool execution|Dispatch approved names through a fixed registry|Return a typed result for missing orders
Tool result messages|Feed lookup results back into chat|Trace a final answer to the returned order
Tool selection|Offer two lookups and a no-tool path|Measure correct selection on ten requests
Parallel tool calls|Run independent read-only lookups concurrently|Preserve result IDs when calls finish out of order
Tool failures|Replay invalid arguments, timeouts and missing data|Prevent invented successful results
Workflow or agent|Draw a fixed refund flow and a model-directed alternative|Identify where flexibility justifies extra calls
Routing and branching|Route by intent with an explicit unknown branch|Send ambiguous requests to clarification
Week 10 lab · LangChain prompt chains|Chain extraction, policy lookup and drafting with LangChain|Stop before drafting when evidence is missing
State machines|Represent pending, approved, rejected and complete states|Reject a transition from rejected to complete
Short-term memory|Persist only the current task state across turns|Resume after a pause without repeating work
Long-term memory|Store user-approved preferences with expiry|Remove a preference and verify future retrieval
Replay a workflow|Reconstruct one run from recorded state transitions|Locate the first divergence between two traces
MCP architecture|Map host, client and server in a local integration|Explain which component controls permissions
MCP resources and tools|Compare reading a policy with invoking a lookup|Choose the right primitive for each operation
Week 11 lab · Local MCP server|Expose one read-only fixture through an SDK|List and call the tool with a test client
MCP client integration|Map discovered schemas into your tool registry|Require approval before trusting new tools
Protocol errors|Simulate an unavailable server and a changed schema|Return a recoverable error without leaking raw internals
LangChain agents|Build a LangChain agent with a lookup tool and a step budget|Terminate on success, budget or repeated action
LangGraph workflows|Port the fixed workflow to a small LangGraph graph|Compare state visibility with the original implementation
LangGraph checkpoints and resume|Persist a LangGraph thread and interrupt it during policy lookup|Restore state and avoid replaying completed steps
Human approval in LangGraph|Show a proposed action and exact arguments for review|Require fresh approval if arguments change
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
Privacy and safe output|Redact identifiers from traces and render generated text as plain text|Verify deletion and test markup as inert text
FastAPI request and response models|Wrap the document assistant in a typed POST endpoint|Reject malformed input and filter internal fields from output
FastAPI concurrency and resource limits|Bound concurrent model calls and set request deadlines|Measure queue time and demonstrate overload handling
API integration tests and threat modeling|Override model dependencies in TestClient and test trust boundaries|Verify denied access, timeout and success responses
Cost accounting|Calculate cost per successful task for two models using token and tool charges|Include retries and failed attempts
Latency profiling|Instrument retrieval, generation and rendering|Find a slow end-to-end trace near p95 and identify its largest delay
Week 15 lab · Caching and invalidation|Key cached results by permissions, model and source version|Prevent stale or cross-user hits
Model routing|Route simple cases to a smaller model|Measure savings at a fixed quality threshold
Observability|Connect request IDs to structured spans and metrics|Trace a slow request without storing raw prompts
Testing in CI|Run fixture tests on every change and model checks separately|Fail a build on a seeded regression
Containers, deployment and rollback|Package the FastAPI service with runtime configuration and readiness checks|Roll back a bad model version in a staging container
System design|Sketch queues, storage, rate limits and failure paths|Explain behavior under a tenfold traffic spike
Capstone scope|Choose a real workflow and define measurable success|Write three user stories and explicit exclusions
Week 16 lab · Capstone baseline|Build the simplest end-to-end path on fixtures|Record initial quality and response time
Capstone data layer|Ingest a small permitted corpus with ownership metadata|Verify updates and isolation across users
Capstone inference|Integrate a model adapter and validated response format|Recover from an unavailable model
Capstone interaction|Design progress, evidence and correction controls|Observe a peer completing one task
Capstone reliability|Add timeouts, fallback and approval where needed|Recover from a simulated dependency outage
Capstone evaluation|Group development misses by cause and fix the most costly failure|Run regression tests and report results on fresh held-out cases
Capstone release|Deploy to a private staging environment or local container|Verify health, rollback and data boundaries
Week 17 lab · Documentation and portfolio|Publish setup instructions, architecture and measured trade-offs locally|Reproduce the demo from the README
Final design interview and portfolio demo|Present measured capstone results and diagram a tenfold traffic increase|Defend a cost tradeoff and diagnose a production failure
`
  .trim()
  .split("\n");
const topics = [
  "Essential Python",
  "Model fundamentals",
  "Prompt engineering",
  "Chat interfaces",
  "Embeddings and search",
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
  "Trace a malformed ticket from disk to the error report. Where would you put a regression test?",
  "Reconstruct the path from the ticket text to a generated token. Where does the context budget apply?",
  "Which classifier error survived both your rules and your prompt? Show the test case.",
  "How would you preserve history if the stream failed halfway through a reply?",
  "A paraphrase ranks below an irrelevant keyword match. Explain your metric and how you would isolate the cause.",
  "Defend a local model choice and reproduce one earlier ranking in SQL. Why does the sort direction change?",
  "Trace a missed result from the query back through ranking, chunking and ingestion.",
  "A retriever returns every relevant page and the answer is still wrong. Identify two possible causes.",
  "Compare a tool argument with a generated source ID. Which checks can you reuse?",
  "Redraw the refund flow and identify two places to stop before calling a model.",
  "Where should user identity live when an MCP tool reads a previous conversation?",
  "Replay a retry after human approval. What state must survive a crash?",
  "Turn a failed agent trace into a regression test. How would you reserve an independent test set?",
  "How could retrieval bypass a permission check in your earlier document assistant?",
  "Sketch a FastAPI request path. Which checks must run before serving a cached response?",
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
      day >= 91 ||
      [20, 29, 36, 59, 89].includes(day) ||
      (day % 7 === 0 && day > 14)
        ? 90
        : day >= 15
          ? 75
          : 60,
    status: day <= 42 ? "Guided" : "Self-study",
  };
});
export type Lesson = (typeof lessons)[number];
export const href = (day: number) => "/learn/day-" + day;
