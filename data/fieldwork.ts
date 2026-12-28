type Example = {
  title: string;
  text: string;
  link?: [string, string];
  commands?: string;
};

export const examples: Partial<Record<number, Example>> = {
  7: {
    title: "Save a local snapshot",
    text: "In a new practice folder with Git installed and your author identity set, save router.py. Create an isolated Python environment. Stage only your script. Change one rule after committing and run git diff to see the change. Leave .venv out of Git.",
    commands: 'python3 -m venv .venv\ngit init\ngit add router.py\ngit commit -m "Test ticket routes"\ngit log -1 --oneline',
    link: ["Git · Make your first commit", "https://git-scm.com/docs/gittutorial#_step_5_make_your_first_commit"],
  },
  8: {
    title: "Predict a class, then improve a number",
    text: "Three billing tickets out of four give an observed frequency of 0.75. The majority rule always picks billing. For a first look at learning, fit a separate number w to a target of 1. Squared loss (w − 1)² at w = 0 is 1. Its slope is −2. Subtract 0.1 times that slope to get 0.2. Loss falls to 0.64. The majority rule itself just counts labels.",
    link: ["Google · Gradient descent", "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent"],
  },
  9: {
    title: "When 90% accuracy hides a failure",
    text: "On nine billing tickets and one access ticket, always choosing billing gets nine right and misses every access case. Report recall for each label. Optionally group rows in a pandas DataFrame to check the counts.",
    link: ["pandas · Grouped statistics", "https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html"],
  },
  11: {
    title: "From one dot product to a layer",
    text: "Multiply [2, 3] by each row of [[1, 0], [0, 1], [1, 1]]. The scores are 2, 3 and 5. In a neural layer, add a bias to each score and apply an activation. A bias of −4 followed by ReLU clips negative values to zero, leaving [0, 0, 1]. Attention uses different processing for its scores. Try the optional NumPy version in Build.",
    link: ["Google · Adding layers to the network", "https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers"],
  },
  16: {
    title: "Keep three piles of tickets",
    text: "Fit a baseline on A–D. Choose between two prompts on E–G. Open H–J only for the final estimate. If H repeats ticket A with a new ID, keep both in one split. Once you edit the prompt after seeing H–J, collect fresh test tickets.",
  },
  26: {
    title: "A slow stream gets one last word",
    text: "While task A awaits a chunk, the user starts B. Cancel A and check the request ID before rendering each event. Even if a late A chunk arrives, only B can update the draft. Log the ID of the discarded event.",
  },
  32: {
    title: "Normalize before comparing",
    text: "The length of [3, 4] is √(9 + 16) = 5. Dividing by five gives [0.6, 0.8]. Its dot product with the unit vector [1, 0] is 0.6. A zero vector has no direction, so reject it before division.",
    link: ["NumPy · Array fundamentals", "https://numpy.org/doc/stable/user/absolute_beginners.html"],
  },
  36: {
    title: "Check a model before downloading",
    text: "Find the license, supported runtime and context on the model card. Two billion weights at eight bits need roughly 2 GB for weights alone. A laptop with 2 GB free has no room left for runtime buffers or the context cache. Use the replay if the artifact does not fit. Bytes on disk and working memory are different measurements.",
    link: ["Hugging Face · Qwen3.5-2B model card", "https://huggingface.co/Qwen/Qwen3.5-2B"],
  },
  40: {
    title: "Trace a passage to its owner",
    text: "Join passage.source_id to document.source_id in the Day 40 script. Passage P should resolve to revision shop-v1. Remove the join condition on paper and count the extra rows if there are two documents.",
    link: ["PostgreSQL · Joins between tables", "https://www.postgresql.org/docs/current/tutorial-join.html"],
  },
  43: {
    title: "Compare the index with Day 42",
    text: "HNSW explores a graph of neighbors. A wider search can recover more matches at a time cost. If 8 of 10 exact IDs return, index recall is 0.8. Even a perfect match only proves agreement with exact search. Use human relevance labels on Day 56.",
  },
  45: {
    title: "Fuse two rankings",
    text: "Give each result 1 / (60 + rank) per list, starting at rank 1. A hit ranked second in both lists earns 2 / 62, about 0.0323. A hit ranked first in just one earns 1 / 61, about 0.0164. Test whether the exact product ID survives.",
  },
  46: {
    title: "A blank page might contain a policy",
    text: "Make a two-page PDF with a text rule on page 1 and an image of its exception on page 2. If extraction returns no text for page 2, keep its page ID and flag it for review. Optional OCR can recover text, but verify dates and negations against the image.",
    commands: 'python -m pip install pypdf==7.4.2\npython -c "from pypdf import PdfReader; print([(i, len(p.extract_text().strip())) for i,p in enumerate(PdfReader(\'policy.pdf\').pages,1)])"',
  },
  52: {
    title: "Can reranking rescue a missing passage?",
    text: "Relevant IDs are A, B and C. Candidates A, X, B, Y recover 2 of 3. Moving B into the top two raises context precision from 1/2 to 2/2. C is still missing. Improve candidate retrieval before tuning the reranker again.",
  },
  56: {
    title: "Give each question one vote",
    text: "Try ten queries. For Q1–Q5 only A is relevant and results are A, X, Y. For Q6–Q9 both A and B matter and results are B, X, A. Q10 has no relevant documents. Average the nine defined recall scores. Expect 7/9 at k = 1 and 9/9 at k = 3. Keep Q10 for the abstention check.",
  },
  57: {
    title: "A valid ID can still cite the wrong fact",
    text: "An answer cites P for pickup and R for Sunday hours. P supports the first claim. R covers refunds only. Citation accuracy is 1/2 even though both IDs exist. Check every claim against the exact cited revision.",
  },
  59: {
    title: "Bring the index decision into your demo",
    text: "Open your Day 43 benchmark. Choose an index setting and justify it against a latency budget. Recheck on the actual documents with the Day 56 labels. Show a query where a missing passage changes the answer.",
  },
  61: {
    title: "A tool call is a proposal",
    text: "The model requests lookup with O-123. Check the registered name and typed arguments before invoking it. Return shipped with call-7 so the next message can identify its evidence. A proposal alone makes zero calls.",
  },
  62: {
    title: "Close the schema",
    text: "The lookup accepts order_id matching O- followed by three digits. With extra fields forbidden, adding a price fails before the tool runs. A valid ID still needs an ownership check in a real service.",
  },
  71: {
    title: "Keep terminal states terminal",
    text: "Allow pending → approved → complete and pending → rejected. A delayed completion for a rejected request has no allowed edge. Keep rejected and record the attempted transition.",
  },
  75: {
    title: "Match request to response",
    text: "On the local stdio connection, the client sends tools/list with JSON-RPC ID 7. Only a result or error with ID 7 closes that request. A notification has no ID. Keep diagnostic logs on stderr so stdout carries protocol messages only.",
    link: ["JSON-RPC · Response object", "https://www.jsonrpc.org/specification#response_object"],
  },
  77: {
    title: "Discover before calling",
    text: "In the v1 SDK example the client initializes a stdio session, checks the server’s tools capability and lists schemas. If the server lacks that capability, stop before lookup. Discovery does not grant permission.",
  },
  81: {
    title: "One node, two exits",
    text: "Reuse the Day 70 policy lookup. The find node writes policy to state. A conditional edge sends a refund to review and ends the run for a missing policy. Only the first path should interrupt.",
  },
  83: {
    title: "Optional handoff between agents",
    text: "A researcher can pass a policy ID and proposed amount to a reviewer. If the amount changes, discard the old decision and seek fresh human approval. Neither agent can grant itself permission.",
  },
  91: {
    title: "Check the sample before the score",
    text: "A test set with 19 routine tickets and one escalation gives 95% accuracy to a system that misses every escalation. Report both group scores and collect more rare cases before estimating their error rate.",
  },
  93: {
    title: "Count agreement before trusting a judge",
    text: "Pass only if the answer names the right policy and preserves the exception. A human gives pass, fail, pass, fail. A judge gives pass, pass, pass, fail. They agree on three of four cases. Inspect case two for a missing rubric rule. Agreement alone cannot establish correctness.",
  },
  101: {
    title: "Rate and concurrency are different limits",
    text: "Two workers are busy and the queue can hold one request. The third waits and the fourth gets an overload response. A separate limit of five starts per minute can still reject request six even if both workers are idle.",
  },
  109: {
    title: "Practice a rollback locally",
    text: "Use a clean directory with only service.py and Dockerfile. Build v1, then build a second tag with ENV MODEL_VERSION=bad added before CMD. Run one at a time. Inspect health with docker ps after five seconds. Stop the bad container, run v1 again and verify healthy. No public endpoint is needed.",
    commands: "docker build -t study:v1 .\ndocker run --rm -d --name study-demo study:v1\ndocker ps\ndocker stop study-demo\n# Add ENV MODEL_VERSION=bad above CMD in Dockerfile.\ndocker build -t study:v2 .\ndocker run --rm -d --name study-demo study:v2\n# Wait for the health checks, then roll back.\ndocker ps\ndocker stop study-demo\ndocker run --rm -d --name study-demo study:v1\ndocker ps\ndocker stop study-demo",
    link: ["Docker · HEALTHCHECK", "https://docs.docker.com/reference/dockerfile/#healthcheck"],
  },
  119: {
    title: "Turn an incident into an interview answer",
    text: "Draw client → API → retrieval → model. Mark a timeout at the model. Show when the alert fired, which version you restored and the measured recovery time. Explain why a shorter timeout reduces waiting but may reject slow valid requests.",
  },
};

const arrays = {
  file: "arrays.py", packages: "numpy==2.5.5 pandas==3.1.2",
  check: "Expect three billing rows, scores [2, 3, 5] and a rejected width. Change one label and explain the failed assertion.",
};
const orders = {
  file: "orders.py", packages: "langchain==1.7.1 pydantic==2.14.4",
  check: "Find the shipped result for call-7. Check that three invalid proposals produce zero calls. Change one valid ID to O-999 and predict which assertion fails.",
};
const approval = {
  file: "approval.py", packages: "langgraph==1.3.6",
  check: "Expect clarify, blocked, approved. Check that find runs once per thread when review restarts. The in-memory saver lasts only for this process. No real payment is made.",
};
const service = {
  file: "service.py", packages: "fastapi==0.170.0 httpx2==2.18.4",
  check: "Run the local test client. Check the filtered reply, 422, 403 and 504 cases, then the readiness sequence 200 → 503 → 200. Extend the fixture with your own retrieval dependency.",
};

export const starters: Partial<Record<number, typeof service>> = {
  9: arrays, 11: arrays,
  61: orders, 62: orders, 63: orders, 64: orders,
  70: {
    file: "policy_chain.py", packages: "langchain-core==1.9.7",
    check: "Refund produces one prompt. The unknown policy returns clarify without drafting. Replace gift card with refund to trigger the count check.",
  },
  77: {
    file: "local_mcp.py", packages: "mcp==1.30.0",
    check: "Run this file once. It starts its own local server. Inspect the schema and the shipped and missing results. Keep the SDK on v1 for this example.",
  },
  80: {
    file: "agent.py", packages: "langchain==1.7.1",
    check: "The model replays proposals offline. Expect shipped, repeat blocked and budget reached. Trace how many distinct IDs reach lookup before each stop.",
  },
  81: approval, 82: approval, 83: approval,
  100: service, 102: service, 109: service,
};
