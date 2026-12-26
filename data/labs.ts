const routingPolicy = `policy = (
    "Classify the support ticket. Return one label only. "
    "billing: refunds, invoices or charges. "
    "access: trouble signing in or resetting a password. "
    "unknown: unclear, unrelated or multiple intents."
)
cases = [
    ("A", "Refund my order", "billing"),
    ("B", "I cannot log in", "access"),
    ("C", "Something went wrong", "unknown"),
    ("D", "My card was charged twice", "billing"),
    ("E", "I need a refund and cannot sign in", "unknown"),
]

def messages(text, examples=()):
    chat = [{"role": "system", "content": policy}]
    for example, answer in examples:
        chat.append({"role": "user", "content": example})
        chat.append({"role": "assistant", "content": answer})
    chat.append({"role": "user", "content": text})
    return chat
`;
const demonstrations = `examples = [
    ("Can someone help?", "unknown"),
    ("Reset my password and send an invoice", "unknown"),
]
`;

const labelContract = `import json

labels = ["billing", "access", "unknown"]
schema = {
    "type": "object",
    "properties": {"label": {"type": "string", "enum": labels}},
    "required": ["label"],
    "additionalProperties": False,
}
`;

const routeReply = `
def route(raw):
    try:
        value = json.loads(raw)
    except json.JSONDecodeError:
        return "review", "syntax"
    if not isinstance(value, dict):
        return "review", "shape"
    if "label" not in value:
        return "review", "missing"
    if set(value) != {"label"}:
        return "review", "extra"
    label = value["label"]
    if label not in schema["properties"]["label"]["enum"]:
        return "review", "invalid"
    if label == "unknown":
        return "review", "uncertain"
    return label, "accepted"
`;
const promptRuns = `v2 = dict(A="billing", B="access", C="unknown", D="billing", E="billing")
v3 = dict(A="billing", B="access", C="access", D="billing", E="billing")
`;

const followUp = `question = "Where is it?"
`;

const chatStream = String.raw`import json

def frame(text, done=False):
    event = {"message": {"content": text}, "done": done}
    return (json.dumps(event, ensure_ascii=False) + "\n").encode()

def events(chunks):
    pending = b""
    for chunk in chunks:
        pending += chunk
        while b"\n" in pending:
            line, pending = pending.split(b"\n", 1)
            if not line.strip():
                continue
            event = json.loads(line.decode("utf-8"))
            if "error" in event:
                raise ValueError(event["error"])
            text = event["message"]["content"]
            done = event["done"]
            if not isinstance(text, str) or type(done) is not bool:
                raise ValueError("invalid fields")
            if done and event.get("done_reason", "stop") != "stop":
                raise ValueError("unfinished generation")
            yield text, done
            if done:
                return
    raise ValueError("partial record" if pending else "missing done")
`;

const chatbot = String.raw`
import asyncio
from contextlib import suppress

class Session:
    def __init__(self):
        self.history = []
        self.active = None
        self.task = None
        self.draft = ""

    def messages(self, question, budget=1024, reserve=200):
        system = {"role": "system", "content": "Use the shop conversation."}
        current = {"role": "user", "content": question}
        # Deterministic replay estimate. Use the model tokenizer in a live adapter.
        def cost(message):
            return 4 + len(message["content"].encode("utf-8"))
        free = budget - reserve - cost(system) - cost(current)
        if free < 0:
            raise ValueError("shorten question")
        kept = []
        for user, reply in reversed(self.history):
            pair = [{"role": "user", "content": user},
                    {"role": "assistant", "content": reply}]
            size = sum(cost(m) for m in pair)
            if size > free:
                break
            kept.append(pair)
            free -= size
        return [system, *(m for pair in reversed(kept) for m in pair), current]

    def start(self, question, connect, timeout=2):
        messages = self.messages(question)
        self.stop()
        attempt = object()
        self.active = attempt
        self.draft = ""
        self.task = asyncio.create_task(self.read(attempt, messages, connect, timeout))
        return self.task

    def stop(self):
        self.active = None
        if self.task and not self.task.done():
            self.task.cancel()

    async def read(self, attempt, messages, connect, timeout):
        try:
            reader = connect(messages)
            while True:
                line = await asyncio.wait_for(reader.readline(), timeout)
                if self.active is not attempt:
                    return
                if not line:
                    raise ValueError("missing done")
                if not line.strip() and line.endswith(b"\n"):
                    continue
                delta, done = next(events([line]))
                self.draft += delta
                print("draft", self.draft)
                if done:
                    self.history.append((messages[-1]["content"], self.draft))
                    print("saved", len(self.history))
                    return
        finally:
            if self.active is attempt:
                self.active = None

def replay_reader(messages):
    # Scripted provider reads the messages actually sent by the client.
    question = messages[-1]["content"]
    prior = [m["content"] for m in messages if m["role"] == "assistant"]
    replies = {"Find order 7": ["Ready for pickup."],
               "Where is it?": ["Café", " Luna."] if prior else ["Which order?"],
               "Repeat the location": prior[-1:] or ["Which order?"]}
    reader = asyncio.StreamReader()
    if question in replies:
        parts = replies[question]
        wire = b"".join(frame(part, i == len(parts)-1) for i, part in enumerate(parts))
        split = wire.find("é".encode()) + 1
        reader.feed_data(wire[:split])
        reader.feed_data(wire[split:])
        reader.feed_eof()
    else:
        reader.feed_data(frame("Checking"))
        # An open, silent connection lets us exercise Stop and the idle timeout.
    return reader

async def demo():
    chat = Session()
    for question in ("Find order 7", "Where is it?", "Repeat the location"):
        await chat.start(question, replay_reader)
    task = chat.start("Check again", replay_reader)
    while not chat.draft and not task.done():
        await asyncio.sleep(0)
    chat.stop()
    with suppress(asyncio.CancelledError):
        await task
    print("cancelled", len(chat.history))
    fresh = Session()
    print("new", len(fresh.history))
    try:
        await fresh.start("Check again", replay_reader, timeout=0.05)
    except TimeoutError:
        print("idle timeout", len(fresh.history))

if __name__ == "__main__":
    asyncio.run(demo())
`;

const releaseCheck = String.raw`
from pathlib import Path
import sys

# A saved synthetic demo transcript, used when no path is supplied.
fixture = """draft Ready for pickup.
saved 1
draft Café
draft Café Luna.
saved 2
draft Café Luna.
saved 3
draft Checking
cancelled 3
new 0
draft Checking
idle timeout 0"""

def verify(transcript):
    lines = transcript.splitlines()
    outcomes = [line for line in lines if not line.startswith("draft ")]
    expected = ["saved 1", "saved 2", "saved 3", "cancelled 3", "new 0", "idle timeout 0"]
    if outcomes != expected:
        raise ValueError("check session outcomes: " + repr(outcomes))
    if lines != fixture.splitlines():
        raise ValueError("check displayed drafts")
    print("PASS: 3 saved, fourth cancelled, fresh session empty, silent read expired")

if __name__ == "__main__":
    transcript = Path(sys.argv[1]).read_text(encoding="utf-8") if len(sys.argv) > 1 else fixture
    verify(transcript)
`;

const shopFaq = String.raw`
# Stable IDs. Each indexed passage contains its question and supported answer.
faqs = {
    "P": "Pickup location? Collect at Café Luna.",
    "R": "Refund timeline? Money returns within five days.",
    "O": "Order status? Track the parcel in your account.",
}
# Hand-assigned teaching coordinates: pickup, refund, tracking.
vectors = {"P": [1, 0, 0], "R": [0, 1, 0], "O": [0, 0, 1]}
`;

const cosineMath = String.raw`
from math import hypot, isfinite

def cosine(left, right):
    if len(left) != len(right):
        raise ValueError("dimension mismatch")
    if not all(isfinite(x) for x in [*left, *right]):
        raise ValueError("nonfinite coordinate")
    a, b = hypot(*left), hypot(*right)
    if not a or not b:
        raise ValueError("zero vector")
    return sum((x / a) * (y / b) for x, y in zip(left, right))
`;

const embeddingClient = String.raw`
import json
import os
import sys
from pathlib import Path
from urllib.request import Request, urlopen

def check_query(index, model, digest, query):
    if (model, digest) != (index["model"], index["digest"]):
        raise ValueError("model version mismatch")
    if len(query) != index["dimensions"]:
        raise ValueError("dimension mismatch")
    cosine(query, query)

def api(endpoint, payload=None):
    base = os.environ.get("OLLAMA_URL", "http://localhost:11434")
    body = json.dumps(payload).encode() if payload is not None else None
    request = Request(base + "/api/" + endpoint, data=body,
                      headers={"Content-Type": "application/json"})
    with urlopen(request, timeout=60) as response:
        return json.load(response)

def model_digest(model):
    for item in api("tags")["models"]:
        if item["name"] == model:
            return item["digest"]
    raise ValueError("install the requested model tag first")

`;

const embeddingIndex = embeddingClient + String.raw`
def build(model, digest, rows):
    if len(rows) != len(faqs):
        raise ValueError("row count mismatch")
    dimensions = len(rows[0])
    for row in rows:
        if len(row) != dimensions:
            raise ValueError("dimension mismatch")
        cosine(row, row)  # also rejects nonfinite and zero vectors
    return {"corpus": "shop-v1", "model": model, "digest": digest,
            "dimensions": dimensions, "passages": faqs,
            "vectors": dict(zip(faqs, rows))}

def live_index(model, question):
    digest = model_digest(model)
    texts = [*faqs.values(), question]
    result = api("embed", {"model": model, "input": texts, "truncate": False})
    rows = result["embeddings"]
    if len(rows) != len(texts):
        raise ValueError("row count mismatch")
    index = build(model, digest, rows[:-1])
    check_query(index, model, model_digest(model), rows[-1])
    return index, rows[-1]

if __name__ == "__main__":
    if sys.argv[1:] == ["--live"]:
        index, query = live_index("all-minilm:latest", "Where can I collect it?")
        Path("shop-live.json").write_text(json.dumps(index), encoding="utf-8")
        print("live", index["digest"], index["dimensions"])
        print(sorted(((key, cosine(query, v)) for key, v in index["vectors"].items()),
                     key=lambda pair: (-pair[1], pair[0])))
    else:
        index = build("illustrative", "hand-v1", list(vectors.values()))
        restored = json.loads(json.dumps(index))
        check_query(restored, "illustrative", "hand-v1", [4, 0, 3])
        print(restored["corpus"], restored["digest"], restored["dimensions"], list(restored["vectors"]))
`;

const judgments = String.raw`
# Freeze judgments by reading the passages before inspecting any ranking.
# None means the corpus cannot supply the requested fact.
cases = [
    ("Q1", "Where can I collect it?", "P", [4, 0, 3]),
    ("Q2", "When will I be reimbursed?", "R", [0, 5, 0]),
    ("Q3", "Can I collect it on Sunday?", None, [5, 0, 1]),
    ("Q4", "Has my shipment moved?", "O", [3, 0, 4]),
]
`;

const exactSearch = String.raw`
import re

def words(text):
    return set(re.findall(r"\w+", text.casefold()))

def ranking(scores):
    return sorted(scores.items(), key=lambda pair: (-pair[1], pair[0]))[:3]

def retrieve(text, query):
    tokens = words(text)
    keyword = {key: len(tokens & words(passage)) for key, passage in faqs.items()}
    semantic = {key: cosine(query, vector) for key, vector in vectors.items()}
    return ranking(keyword), ranking(semantic)
`;

const shopSearch = shopFaq + cosineMath + judgments + exactSearch;

const faqHelper = shopFaq + cosineMath + embeddingClient + String.raw`
CHAT = "qwen3.5:2b"
UNKNOWN = "No supported answer."
QUESTIONS = ["Where can I collect it?", "Can I collect it on Sunday?",
             "Where do I track my parcel?", "Can someone else collect my order?"]

def prompt(question, passage):
    return [{"role": "system", "content": "Decide whether the passage explicitly answers the question. Return one JSON object with key verdict. Use value SUPPORTED only for an explicit answer. Otherwise use UNKNOWN."},
            {"role": "user", "content": "Passage: " + passage + "\nQuestion: " + question}]

def answer(question, hits, passages, generate, threshold=0.40):
    key, score = sorted(hits.items(), key=lambda item: (-item[1], item[0]))[0]
    if score < threshold:
        return None, UNKNOWN
    passage = passages[key]
    text = generate(prompt(question, passage)).strip()
    try:
        verdict = json.loads(text)
    except json.JSONDecodeError:
        verdict = None
    if verdict != {"verdict": "SUPPORTED"}:
        return None, UNKNOWN
    return key, passage.split("? ", 1)[1]

def live_hits(index, question):
    model = index["model"]
    query = api("embed", {"model": model, "input": question, "truncate": False})["embeddings"][0]
    check_query(index, model, model_digest(model), query)
    return {key: cosine(query, v) for key, v in index["vectors"].items()}

def chat_request(messages, stream=False):
    return {"model": CHAT, "messages": messages, "think": False, "stream": stream,
            "format": {"type": "object", "properties": {"verdict": {
                "type": "string", "enum": ["SUPPORTED", "UNKNOWN"]}},
                "required": ["verdict"], "additionalProperties": False},
            "options": {"temperature": 0, "num_ctx": 1024, "num_predict": 32}}

def local_chat(messages):
    result = api("chat", chat_request(messages))
    if not result["done"] or result.get("done_reason") != "stop":
        raise ValueError("incomplete generation")
    return result["message"]["content"]
`;

export const labs = [
  {
    code: 'ticket = "Please refund my order"\nneeds_billing = "refund" in ticket.lower()\nif needs_billing:\n    label = "billing"\nelse:\n    label = "unknown"\nprint(label)',
    exercise:
      "Change the input to “Money back please”. Add a second phrase to the rule and test both inputs plus “Hello”.",
    stretch:
      "Return unknown on conflicting intents and write a small decision table.",
    verify: "Both refund phrases print billing. Hello prints unknown.",
    questions: [
      [
        "What type is needs_billing?",
        "A Boolean. The substring check produces True or False.",
      ],
      [
        "Why does an empty search phrase match every ticket?",
        "The empty string occurs at every boundary. Reject blank rules before routing.",
      ],
    ],
  },
  {
    code: 'def normalize(text):\n    return " ".join(text.lower().split())\n\nassert normalize("  RESET   Password ") == "reset password"\nprint(normalize("  Pay   NOW "))',
    exercise:
      "Write route(text) using normalize. Return access for reset password and unknown for blank text.",
    stretch:
      "Test tabs, line breaks and mixed case. Keep an unchanged copy for display.",
    verify:
      "Add assertions for a mixed-case reset request and whitespace. Running the file prints pay now without AssertionError.",
    questions: [
      [
        "Why use split without a separator?",
        "It groups runs of whitespace and ignores leading and trailing whitespace. Joining inserts exactly one space.",
      ],
      [
        "When could normalization hurt?",
        "Case-sensitive IDs or code can change meaning. Normalize only the field used for comparison.",
      ],
    ],
  },
  {
    code: 'import json\ntickets = [\n    {"id": 1, "text": "refund", "expected": "billing"},\n    {"id": 2, "text": "login", "expected": "access"}\n]\npayload = json.dumps(tickets)\nrestored = json.loads(payload)\nassert restored == tickets\nfor row in restored:\n    print(row["id"], row["expected"])',
    exercise:
      "Add an unknown example with id 3. Collect the IDs into a list and compare its length to the length of set(ids).",
    stretch:
      "Reject missing text or an expected label outside the three allowed categories.",
    verify:
      "Three lines appear, ending in 3 unknown. A duplicate ID should fail your uniqueness assertion.",
    questions: [
      [
        "Why keep expected separate from text?",
        "It is the reference answer for scoring. Sending it to the classifier leaks the answer.",
      ],
      [
        "Does valid JSON guarantee a valid ticket?",
        "No. A number alone is valid JSON. Check the required fields and types after parsing.",
      ],
    ],
  },
  {
    code: 'import json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / "tickets.jsonl"\n    path.write_text(\'{"id": 4}\\n{"id": 9}\\n\', encoding="utf-8")\n    with path.open(encoding="utf-8") as source:\n        for number, line in enumerate(source, 1):\n            row = json.loads(line)\n            print(number, row["id"])',
    exercise:
      "Insert an empty line between records. Skip blank lines and count parsed rows separately.",
    stretch:
      "Add a text field to each row, normalize it with yesterday’s data structure and retain the original ID.",
    verify:
      "The starter prints 1 4 then 2 9. After the change the second record appears on line 3 and the count is 2.",
    questions: [
      [
        "Why iterate over the file?",
        "Only the current line and working state need to fit in memory.",
      ],
      [
        "Why record both ID and line number?",
        "An ID follows a ticket across exports. A line number locates the exact row in this export.",
      ],
    ],
  },
  {
    code: 'import json\nrows = [\'{"text":"login"}\', \'{\', \'null\', \'{"text":42}\']\nfor n, raw in enumerate(rows, 1):\n    try:\n        row = json.loads(raw)\n    except json.JSONDecodeError:\n        print(n, "syntax")\n        continue\n    text = row.get("text") if isinstance(row, dict) else None\n    print(n, "ok" if isinstance(text, str) and text.strip() else "field")',
    exercise:
      "Add an empty object, a spaces-only string and one valid refund. Count each reason.",
    stretch:
      "Process Day 4’s file as a stream and collect only rejected line numbers and reasons.",
    verify:
      "Starter statuses are ok, syntax, field, field. With the additions expect two valid rows, one syntax failure and four field failures.",
    questions: [
      [
        "Why check isinstance before strip?",
        "A number may be present but has no string methods.",
      ],
      [
        "What does continue protect here?",
        "A failed parse skips all remaining processing for that row, avoiding accidental reuse of an earlier row.",
      ],
    ],
  },
  {
    code: 'import unittest\n\ndef route(text):\n    return "billing" if "refund" in text.lower().split() else "unknown"\n\nclass TestRoute(unittest.TestCase):\n    def test_word(self):\n        self.assertEqual(route("REFUND please"), "billing")\n\n    def test_partial(self):\n        self.assertEqual(route("refundable"), "unknown")\n\nif __name__ == "__main__":\n    unittest.main()',
    exercise:
      "Remove split and observe the failing partial-word test. Restore it and add a test for refund! before fixing punctuation.",
    stretch:
      "Use subTest for a table of examples including tabs, blank input and punctuation. Document which punctuation is supported.",
    verify:
      "Starter reports two tests and OK on stderr. Restore green results with three passing tests after handling the exclamation mark.",
    questions: [
      [
        "Why see the test fail first?",
        "It shows the test detects the defect you intended to fix.",
      ],
      [
        "What does a passing suite prove?",
        "The tested examples met their expectations in this run. New language patterns can still fail.",
      ],
    ],
  },
  {
    code: 'def route(text):\n    clean = " ".join(text.lower().split())\n    if "refund" in clean:\n        return "billing"\n    return "unknown"\n\ncases = [("REFUND", "billing"), ("money back", "billing"),\n         ("hello", "unknown")]\nmisses = [(x, y) for x, y in cases if route(x) != y]\nprint(misses)',
    exercise:
      "Create a clean environment with python3 -m venv .venv (Windows: py -m venv .venv). Run the script with .venv/bin/python or .venv\\Scripts\\python.exe. Read tickets.jsonl using Day 4’s loop and Day 5’s validation. Recognize money back, reset password and password reset. Keep invalid rows out of scoring.",
    stretch:
      "Add a message containing both refund and reset password. Define a manual review rule and test that reversing the phrase order gives the same decision.",
    verify:
      "The starter misses money back. After your change expect [] on the original examples. Run the five supplied records. Expect access, billing, unknown and two rejections. Test a new paraphrase and explain its result.",
    questions: [
      [
        "Why keep the original failure after fixing it?",
        "It becomes a regression test. Later changes should preserve behavior you deliberately added.",
      ],
      [
        "Does a perfect result prove generalization?",
        "No. These examples shaped the rules. Score a separate untouched sample to estimate behavior on new tickets.",
      ],
    ],
  },
  {
    code: 'from collections import Counter\ntrain = ["billing", "access", "billing"]\nfitted = Counter(train).most_common(1)[0][0]\n\ndef predict(text):\n    return fitted\n\nprint(predict("login failed"))',
    exercise:
      "Add two access examples to train and fit again. Then change only the string passed to predict.",
    stretch:
      "Split six labeled tickets by ID before fitting and assert the two ID sets are disjoint.",
    verify:
      "Initially the prediction is billing. Refitting changes it to access. Changing only the input never changes this baseline.",
    questions: [
      [
        "Which line fits the baseline?",
        "Counting training labels and selecting the most frequent one estimates a parameter from data.",
      ],
      [
        "Why keep such a weak model?",
        "A majority predictor gives a cheap comparison. A complex router can look accurate by ignoring minority classes.",
      ],
    ],
  },
  {
    code: 'pairs = [("billing","billing"), ("access","billing"),\n         ("access","access"), ("billing","unknown")]\ncorrect = sum(actual == guess for actual, guess in pairs)\nfp = sum(a != "billing" and g == "billing" for a, g in pairs)\nprint(correct / len(pairs), fp)',
    exercise:
      "Count false negatives for billing and compute precision and recall. Simulate correcting one false alarm and then one miss. Compare accuracy and staff time for both versions.",
    stretch:
      "Compare accuracy with the Day 8 majority predictor and explain the error cost.",
    verify:
      "Initially accuracy is 0.5 with one false positive and one false negative. Either fix raises accuracy to 0.75. The false alarm fix saves two minutes and the missed ticket fix saves ten.",
    questions: [
      [
        "Is a missed billing request a false positive for billing?",
        "No. It is a false negative because the true class was billing and the prediction was something else.",
      ],
      [
        "Teach back why accuracy can mislead.",
        "If 95 of 100 tickets are billing, always guessing billing gets 95% while missing every other ticket. Inspect each class.",
      ],
    ],
  },
  {
    code: "def remaining(limit, instructions, history, reply):\n    return limit - instructions - history - reply\n\nbudget = remaining(1024, 120, 600, 200)\nprint(budget)\nassert budget >= 0",
    exercise:
      "Add a 130-token question. If it exceeds budget, remove a 60-token old turn and recompute. Never trim the instructions.",
    stretch:
      "Write a function that drops oldest complete turns until the question fits or raises an error.",
    verify:
      "The initial budget is 104. The question exceeds it by 26. Removing the old turn leaves 34 tokens spare after the question.",
    questions: [
      [
        "Can you budget using word count alone?",
        "No. Tokenizers can split words and punctuation differently. Use counts from the selected model and include message formatting.",
      ],
      [
        "Why reserve output space?",
        "When prompt and generation share a context window, a full prompt leaves no space for a reply. Check separate provider limits too.",
      ],
    ],
  },
  {
    code: "from math import exp, sqrt\nquery = [1, 0]\nkeys = [[1, 0], [0, 1], [99, 0]]\nvalues = [10, 2, 500]\nposition = 1\nscores = [sum(a*b for a,b in zip(query,k))/sqrt(len(query))\n          for k in keys[:position+1]]\nparts = [exp(s-max(scores)) for s in scores]\nweights = [x/sum(parts) for x in parts]\nprint(round(sum(w*v for w,v in zip(weights,values)), 2))",
    exercise:
      "Predict the effect of changing 500 to 5000. Then set the query to [0, 0] and explain the output.",
    stretch:
      "Replace scalar values with pairs. Compute each output coordinate and assert the weights sum to one within a small tolerance.",
    verify:
      "The starter prints 7.36. Changing the future value makes no difference. A zero query gives equal weights and prints 6.0.",
    questions: [
      [
        "Why exclude future keys before softmax?",
        "Otherwise future positions affect the denominator even if you later zero their contributions.",
      ],
      [
        "What do keys and values contribute?",
        "Keys participate in scoring. Values supply the content combined with those scores.",
      ],
    ],
  },
  {
    code: 'from math import exp\nlogits = {"five": 3, "ten": 2, "two": 1}\nfor t in (0.5, 2):\n    weights = {k: exp((s-max(logits.values()))/t)\n               for k,s in logits.items()}\n    print(t, round(weights["five"]/sum(weights.values()), 3))',
    exercise:
      "Switch the top two logits. Add a greedy branch for zero and compare its answer to a policy stating ten days.",
    stretch:
      "Simulate 1,000 draws with random.Random(42).choices and compare empirical frequencies with the computed distribution.",
    verify:
      "Initially five has probabilities 0.867 and 0.506 after rounding. Swapping scores makes ten the greedy choice.",
    questions: [
      [
        "Why subtract the maximum?",
        "It keeps exponents bounded and cancels from numerator and denominator.",
      ],
      [
        "Does temperature measure factual confidence?",
        "No. It reshapes the next-token distribution without adding evidence.",
      ],
    ],
  },
  {
    code: 'import json\nrequest = {"model":"demo", "stream":False,\n           "messages":[{"role":"user","content":"Refund please"}]}\nbody = json.dumps(request).encode("utf-8")\nassert json.loads(body) == request\n\ndef parse(status, raw):\n    if status != 200:\n        raise ValueError(f"HTTP {status}")\n    data = json.loads(raw)\n    msg = data.get("message") if isinstance(data, dict) else None\n    if not isinstance(msg, dict) or not isinstance(msg.get("content"), str):\n        raise ValueError("missing content")\n    return msg["content"]\n\nprint(parse(200, b\'{"message":{"content":"billing"}}\'))',
    exercise:
      "Write tests using 503 with an empty body, 200 with {} and 200 with malformed JSON. Inspect the error for each.",
    stretch:
      "Reject blank content and check the label against billing, access and unknown separately from transport parsing.",
    verify:
      "The starter prints billing. Expect HTTP 503, missing content and JSONDecodeError respectively. Confirm a valid but wrong label reaches your scoring layer.",
    questions: [
      [
        "Why check status before JSON?",
        "An error response might contain plain text. Parsing it first can hide the useful status.",
      ],
      [
        "What does a fixture prove?",
        "It verifies behavior on recorded inputs. It cannot establish live availability or model accuracy.",
      ],
    ],
  },
  {
    code: 'import json, os\nfrom urllib.request import Request, urlopen\nmodel = os.getenv("OLLAMA_MODEL")\npayload = {"model":model, "stream":False, "think":False,\n           "format":{"type":"object","properties":{"label":{"type":"string",\n               "enum":["billing","access"]}},"required":["label"],\n               "additionalProperties":False},\n           "options":{"temperature":0,"num_predict":64,"num_ctx":2048}, "messages":[\n    {"role":"user","content":"Classify the ticket. Allowed labels are billing and access. Return only JSON. Example: invoice missing -> billing. Password reset -> access. Classify: I need a refund on order 42."}]}\nif model:\n    req = Request("http://127.0.0.1:11434/api/chat",\n                  data=json.dumps(payload).encode(),\n                  headers={"Content-Type":"application/json"})\n    with urlopen(req, timeout=120) as response:\n        data = json.load(response)\nelse:\n    data = {"message":{"content":json.dumps({"label":"billing"})}}\nresult = json.loads(data["message"]["content"])\nlabel = result["label"]\nif label not in ("billing", "access"):\n    raise ValueError(f"Unexpected label: {label!r}")\nprint("live" if model else "replay", label, label == "billing")',
    exercise:
      "Reuse Day 13’s parser on the three supplied replay cases. Separate recorded answers from expected labels and score the batch.",
    stretch:
      "Time two local requests with perf_counter if available. Otherwise simulate a timeout and a missing message with unittest.mock.",
    verify:
      "Offline output is replay billing True. With two correct replies and one incorrect reply your score should be 2/3. Report observed live output separately.",
    questions: [
      [
        "Where is inference performed in replay mode?",
        "Nowhere. The script reads a fixed object, so the score tests the harness only.",
      ],
      [
        "Why compare cold and warm requests?",
        "Loading weights can dominate the first request. A warm measurement alone can hide startup delays.",
      ],
    ],
  },
  {
    code: routingPolicy + `
def rule(text):
    text = text.lower()
    if "refund" in text:
        return "billing"
    if "log in" in text:
        return "access"
    return "unknown"

# Saved local responses, keyed by ticket ID
saved = dict(A="billing", B="access", C="unknown", D="billing", E="billing")
for key, text, expected in cases:
    chat = messages(text)
    assert chat[-1]["content"] == text
    print(key, expected, rule(text), saved[key])`,
    exercise: "Read the columns as ID, expected, rule and saved prediction. Count matches for each approach. Inspect the messages for E. Add a mixed-intent guard to the rule before the refund branch, then test a reversed request.",
    stretch: "Replace the saved lookup with Day 14’s local transport. Send messages(text) and request plain text without the old two-label format. Check the raw reply against the three allowed labels. Record any extra text as invalid.",
    verify: "The original rule gets A, B and C right. The saved model also gets D right. Both miss E. Your new guard should route both orders of the mixed request to unknown. Editing the policy alone cannot change the saved predictions.",
    questions: [
      ["Where does the human answer belong?", "Keep it with the evaluator. Sending it in the current ticket leaks the answer and inflates the score."],
      ["Why could the Day 14 schema prevent a correct answer?", "It permitted only billing and access. Adding unknown in a prompt cannot expand that contract by itself."],
    ],
  },
  {
    code: routingPolicy + "\n" + demonstrations + `
before = dict(A="billing", B="access", C="unknown", D="billing", E="billing")
after = dict(A="billing", B="access", C="unknown", D="billing", E="billing")
scores = [0, 0]
for key, text, expected in cases:
    assert text not in {sample for sample, _ in examples}
    assert len(messages(text, examples)) == 6
    scores[0] += before[key] == expected
    scores[1] += after[key] == expected
    if before[key] != after[key]:
        print(key, before[key], "->", after[key])
print("correct", *scores, "out of", len(cases))`,
    exercise: "Run the saved comparison. Then simulate a tradeoff by changing E to unknown and B to unknown in the after dictionary only. Identify the correction and the regression. Label the edited run as a simulation.",
    stretch: "Run a live comparison with the same model and settings. Reverse just the two examples. Compare output by ID and record the extra input tokens when available.",
    verify: "The recorded comparison prints no changes and scores 4 and 4. The simulation reports B and E as changes and still scores 4 and 4. B loses a correct access label while E gains a correct escalation.",
    questions: [
      ["What changes when you add a demonstration?", "The sequence of input tokens changes. The model uses that context during inference without updating its weights."],
      ["Why keep demonstration tickets out of the evaluation set?", "Repeating a labeled example can reward copying. Separate tickets make it easier to see whether the boundary transfers."],
    ],
  },
  {
    code: routingPolicy + "\n" + demonstrations + `
import json
from pathlib import Path
from tempfile import TemporaryDirectory

priority = ("First check for two requests. If both billing and login help "
            "are requested, return unknown. Otherwise classify one intent. ")
${promptRuns}
def record(version, key, text, expected):
    chat = messages(text, examples)
    if version == "v3":
        chat[0]["content"] = priority + policy
    request = dict(model="qwen3.5:2b", stream=False, think=False,
                   options=dict(temperature=0, num_ctx=2048, num_predict=16),
                   messages=chat)
    observed = v2 if version == "v2" else v3
    return dict(version=version, ticket=key, request=request,
                expected=expected, response=observed[key])

with TemporaryDirectory() as folder:
    path = Path(folder) / "runs.jsonl"
    with path.open("x", encoding="utf-8") as log:
        for case in cases:
            for version in ("v2", "v3"):
                print(json.dumps(record(version, *case)), file=log)
    runs = [json.loads(line) for line in path.read_text().splitlines()]
    for key, _, expected in cases:
        a, b = [row for row in runs if row["ticket"] == key]
        if a["response"] != b["response"]:
            print(key, expected, a["response"], b["response"])`,
    exercise: "Print the first and last messages for the changed ticket in each run. Compare the two settings dictionaries. Count correct labels by version and decide which version should advance.",
    stretch: "Write to a fresh permanent file and load it in a second script. Reject missing or duplicate version and ticket pairs. Shuffle the lines and compare by version name instead of file order.",
    verify: "Expect ten records. The only printed change is C unknown unknown access. The last user message and options match. The new instruction costs one correct answer and leaves E unresolved. Keep v2 over v3 for this comparison.",
    questions: [
      ["Why save the exact messages when you already have a version name?", "A name cannot reconstruct formatting, example order or the final ticket if the prompt builder changes."],
      ["How can you isolate a scoring bug from a generation change?", "Pass the same saved replies through both graders. Any disagreement then comes from grading or reference data."],
    ],
  },
  {
    code: labelContract + "\n" + routingPolicy + `
policy = policy.replace("Return one label only.",
                        "Return a JSON object with one label field.")
# Synthetic responses for the five development tickets
replay = dict(A="billing", B="access", C="unknown", D="sales", E="billing")
for key, text, expected in cases:
    request = dict(model="qwen3.5:2b", messages=messages(text),
                   stream=False, format=schema)
    raw = json.dumps({"label": replay[key]})
    value = json.loads(raw)
    valid = (isinstance(value, dict) and set(value) == {"label"}
             and isinstance(value["label"], str) and value["label"] in labels)
    if not valid:
        print(key, "invalid")
    else:
        print(key, "correct" if value["label"] == expected else "wrong")`,
    exercise: "Inspect request for E. Check that the human answer stays out of the final user message. Replace D’s reply with an empty object, then with a billing object containing an extra key. Finally fix D to billing and E to unknown. Record valid and correct counts separately.",
    stretch: "Use Day 14’s HTTP client to send request and read the returned message content instead of using replay. Compare live and synthetic results separately. Save one valid but incorrect prediction if you find one.",
    verify: "Initially four of five responses are valid and three are correct. D fails both malformed-object trials. E passes validation but misses the expected label. With both fixture repairs all five should pass. These are checks of your evaluator.",
    questions: [
      ["Why does declaring a property alone leave a gap?", "A property description governs the field when present. Listing it in required also rejects objects that omit it."],
      ["Can a valid billing prediction still be wrong?", "Yes. Billing belongs to the enum, but ticket E has two intents and policy requires unknown. Compare the label with independent evidence."],
    ],
  },
  {
    code: labelContract + routeReply + `
replies = {
    "C": '{"label":"unknown"}',
    "B": '{}',
    "D": '{"label":"billing","note":"urgent"}',
    "E": '{"label":"sales"}',
    "A": '{"label":"billing"}',
}
reviews = 0
for key, raw in replies.items():
    destination, reason = route(raw)
    print(key, destination, reason)
    reviews += destination == "review"
print("review minutes", reviews * 2)`,
    exercise: "Add three responses to the dictionary using new IDs. Use a lone opening brace, JSON null and a label whose value is a number. Assert each reason. Count contract failures separately from valid escalations and calculate the review cost.",
    stretch: "Change the accepted label for A to access. Explain why the validator still accepts it. Combine this function with Day 18’s reference labels and report wrong automated routes separately from human reviews.",
    verify: "The first five reasons are uncertain, missing, extra, invalid and accepted. The new cases produce syntax, shape and invalid. After adding them, seven reviews cost 14 minutes. Six reviews come from invalid responses and one from uncertainty.",
    questions: [
      ["Why preserve an uncertainty reason separately from a parser failure?", "Both need review, but only the parser failure indicates a broken response contract. Combining them hides the cause of extra work."],
      ["What should happen to an unexpected fourth label?", "Reject it before dispatch, queue the ticket for review and log the failure category. Never guess a default queue."],
    ],
  },
  {
    code: labelContract + "\n" + routingPolicy + routeReply + `
from collections import Counter
from urllib.request import Request, urlopen
import sys

# Freeze before viewing any results.
test = [
    ("T1", "Where is my refund for the blue shirt?", "billing"),
    ("T2", "Can you resend last month's invoice?", "billing"),
    ("T3", "I want my money back for order 53", "billing"),
    ("T4", "There are two charges for one subscription", "billing"),
    ("T5", "The reset password link expired", "access"),
    ("T6", "The sign-in page keeps looping", "access"),
    ("T7", "My login code never arrives", "access"),
    ("T8", "Please change my shipping address", "unknown"),
    ("T9", "Send an invoice and reset my password", "unknown"),
    ("T10", "Can you check this for me?", "unknown"),
]
majority = Counter(["billing", "access", "billing"]).most_common(1)[0][0]

def rules(text):
    clean = " ".join(text.lower().split())
    if "refund" in clean or "money back" in clean:
        return "billing"
    if "reset password" in clean or "password reset" in clean:
        return "access"
    return "unknown"

policy = policy.replace("Return one label only.",
                        "Return a JSON object with one label field.")

def classify(text):
    body = dict(model="qwen3.5:2b", messages=messages(text), format=schema,
                stream=False, think=False,
                options=dict(temperature=0, num_ctx=2048, num_predict=64))
    request = Request("http://127.0.0.1:11434/api/chat",
                      data=json.dumps(body).encode(),
                      headers={"Content-Type": "application/json"})
    with urlopen(request, timeout=120) as response:
        return json.load(response)["message"]["content"]

replay = {
    "T1": '{"label": "refunds"}',
    "T2": '{"label": "invoices"}',
    "T3": '{"label": "refunds"}',
    "T4": '{"label": "billing"}',
    "T5": '{"label": "access"}',
    "T6": '{"label": "access"}',
    "T7": '{"label": "access"}',
    "T8": '{"label": "billing"}',
    "T9": '{"label": "unknown"}',
    "T10": '{\\n  "label": "unknown"\\n}',
}
live = "--live" in sys.argv

def model(key, text):
    raw = classify(text) if live else replay[key]
    destination, reason = route(raw)
    if reason == "accepted":
        return destination
    return "unknown" if reason == "uncertain" else None

def report(name, predict):
    correct = invalid = reviews = 0
    misses = dict.fromkeys(labels, 0)
    for key, text, gold in test:
        answer = predict(key, text)
        invalid += answer is None
        reviews += answer in (None, "unknown")
        correct += answer == gold
        misses[gold] += answer != gold
    print(name, correct, "/", len(test), "invalid", invalid,
          "reviews", reviews, "misses", misses)

report("majority", lambda key, text: majority)
report("rules", lambda key, text: rules(text))
report("live" if live else "replay", model)`,
    exercise: "Save as classifier.py and run python3 classifier.py. Add a line inside the loop to print each ID, reference and prediction. In a copy of the replay, replace T9 with an empty JSON object. Predict which counters change, check them and restore the capture.",
    stretch: "With Day 14’s local Ollama server running and qwen3.5:2b installed, run python3 classifier.py --live. Save the new raw responses by ID before grading. Compare your run with the capture and document the runtime and model versions. A failed HTTP request stops the run. Diagnose it before reporting a score.",
    verify: "Majority, rules and replay score 4, 6 and 6 out of ten. They require 0, 7 and 5 reviews. After corrupting T9 the replay has five correct, four invalid and still five reviews. Include all three reports and a routing recommendation in your project README.",
    questions: [
      ["Why fit the majority label on earlier training data?", "Selecting the most common answer from the test labels would give the baseline information unavailable when routing a new ticket."],
      ["What changes if a correct unknown becomes malformed?", "The review still happens. Accuracy falls and invalid replies increase because the system can no longer justify that review with a valid label."],
    ],
  },
  {
    code: routingPolicy + "\n" + promptRuns + `
gold = {key: label for key, text, label in cases}
assert len(gold) == len(cases), "duplicate reference ID"
assert gold.keys() == v2.keys() == v3.keys(), "check run IDs"

for name, run in [("v2", v2), ("v3", v3)]:
    correct = sum(run[key] == target for key, target in gold.items())
    print(name, correct, "/", len(gold))

for key, target in gold.items():
    before = v2[key] == target
    after = v3[key] == target
    if before and after:
        continue
    change = "regression" if before else "fix" if after else "still wrong"
    print(key, change, target, v2[key], v3[key])`,
    exercise: "Run the saved comparison. In a copy, set v3’s prediction for E to unknown. Explain the tied scores using both affected IDs. Delete D from v3 and verify that grading stops. Restore the records before saving your decision.",
    stretch: "Add a development ticket that mentions a refund but asks only for login help. Write the reference first and explain your reading of the policy. Collect both versions’ replies using Day 17’s request settings, or mark your own predictions as simulated.",
    verify: "The original scores are 4/5 and 3/5. C regresses and E stays wrong. The simulated fix gives 4/5 each, with one regression and one fix. Missing D triggers check run IDs before any scores appear.",
    questions: [
      ["Why pair runs by ticket ID?", "When replies arrive in different orders, comparing by position can invent a regression. Check coverage and compare each ID against its own reference."],
      ["Why retire a test set after tuning on its errors?", "The errors have influenced the next design. Keep the examples for regression tests and reserve fresh cases for an independent estimate."],
    ],
  },
  {
    code: followUp + `
sessions = {
    "A": [("Find my order.", "Order 7 is at Café Luna.")],
    "B": [("Find my train.", "Train 8 is at platform 3.")],
}

def messages(session, question):
    chat = [{"role": "system", "content": "Use only this chat. Ask if unsure."}]
    for user, answer in sessions.get(session, []):
        chat.append({"role": "user", "content": user})
        chat.append({"role": "assistant", "content": answer})
    chat.append({"role": "user", "content": question})
    return chat

for session in ("A", "B", "new"):
    chat = messages(session, question)
    print(session, [m["role"] for m in chat], chat[-2]["content"])`,
    exercise: "Print the full message list for A and B. Add a completed correction to A moving the order to Gate 4. Build A twice and check that the second request does not gain an extra question. Inspect B and a new session for traces of Gate 4.",
    stretch: "Use Day 14’s local client with messages('A', question) and streaming disabled. Compare the live answer with an empty session. Record the request separately from the generated text. A model may still guess.",
    verify: "Initially A and B each have four messages. The new chat has two. After the correction both builds of A have six, B has four and only A mentions Gate 4.",
    questions: [
      ["Why does the same follow-up mean different things in A and B?", "The preceding messages identify a different object and location. The request supplies that context each time."],
      ["When should you store the next pair?", "After a successful answer. Keep the pending question separate so a retry cannot append it twice."],
    ],
  },
  {
    code: followUp + `
# Each cost includes the formatting for that part of the request.
history = [("greeting", 60), ("account details", 300), ("order at Café Luna", 240)]

def trim(turns, incoming, limit=1024, system=120, reply=200):
    free = limit - system - incoming - reply
    if free < 0:
        raise ValueError("shorten question")
    kept = []
    for name, cost in reversed(turns):
        if cost > free:
            break
        kept.append(name)
        free -= cost
    return kept[::-1], free

# Simulate the follow-up with a long pasted receipt.
print(question, trim(history, 130))
print(trim(history, 704))`,
    exercise: "Draw the retained turns for input costs 104, 130 and 465. Run all three and confirm history stays unchanged. Try 705 and catch the error. Decide what to ask when the location has disappeared.",
    stretch: "Change the reply reserve to 300. Find the largest input that still retains the order. Write tests one token below and above that boundary. Explain why keeping only a greeting would be misleading.",
    verify: "104 keeps all three with zero spare. 130 drops only the greeting and leaves 34. At 465 even the newest pair cannot fit. 704 fits without history and 705 raises shorten question. With a 300-token reserve the order fits through 364.",
    questions: [
      ["Why keep complete pairs?", "An isolated reply may refer to a missing question. Dropping the pair preserves the conversation structure."],
      ["Why can a request fit yet still need clarification?", "Trimming may remove the only evidence resolving a pronoun. Ask what the user means before answering."],
    ],
  },
  {
    code: chatStream + `
wire = frame("Café") + frame(" Luna") + frame(".", True)
cut = wire.index("é".encode()) + 1
chunks = [wire[:cut], wire[cut:]]
parts = []
for text, done in events(chunks):
    parts.append(text)
    print(repr(text), done)
print("".join(parts))`,
    exercise: "Print the last byte of the first read in hex. Decode that read alone inside a try block and catch UnicodeDecodeError. Restore the parser and move the cut to every possible byte boundary, checking the joined answer each time.",
    stretch: "Adapt Day 14’s local chat request to stream text with thinking disabled. Pass the binary response iterator to events. Compare time to first nonempty text with total elapsed time. Keep the synthetic replay as your repeatable test.",
    verify: "The split leaves c3 at the end of read one. The parser yields three events and Café Luna. including the final period. Dropping the entire final frame raises missing done. Removing only the last newline raises partial record under this strict policy.",
    questions: [
      ["Why split on a newline byte before decoding?", "A read can end inside a UTF-8 character. Collecting the whole line keeps those bytes together for decoding."],
      ["Why process text before stopping at done?", "A final event can carry content. Breaking first can lose the last part of the answer."],
    ],
  },
  {
    code: String.raw`def display(deltas):
    draft = ""
    print("pending", flush=True)
    for text, done in deltas:
        draft += text
        state = "complete" if done else "streaming"
        print(state, ascii(draft), flush=True)
        if done:
            return draft
    print("failed", ascii(draft), flush=True)
    return None

history = []
for attempt in [[("Café", False)], [("Café", False), (" Luna.", True)]]:
    answer = display(attempt)
    if answer is not None:
        history.append(answer)
print("saved", len(history))`,
    exercise: "Add an empty attempt and an attempt containing the Python escape sequence \\x1b followed by [31m. End the latter with a completion event. Check the terminal output and count saved answers. Then pass the complete Day 24 event iterator into display.",
    stretch: "Replace ascii with repr for readable accented text. Wrap iteration in an exception handler for Day 24’s ValueError and display failed before returning None. Never promote a draft after a parser error.",
    verify: "Initially the failed draft is visible and only one answer is saved. An empty attempt fails. The control character prints as an escape without changing terminal color. The added complete attempt raises the saved count to two.",
    questions: [
      ["Why can an answer look complete before the client accepts it?", "Punctuation is generated text. The client waits for the protocol’s completion signal and checks the outcome."],
      ["Why does the terminal show the growing answer several times?", "Each line is a snapshot of one draft. An interface would replace the same text node on each update."],
    ],
  },
  {
    code: `import asyncio

async def produce(started):
    try:
        started.set()
        await asyncio.Event().wait()  # Simulate a stalled read.
    finally:
        print("reader closed")

async def main():
    active = 1
    started = asyncio.Event()
    task = asyncio.create_task(produce(started))
    await started.wait()
    active = 2  # The learner pressed Stop, then sent another request.
    task.cancel()
    try:
        await task
    except asyncio.CancelledError:
        print("cancelled")

    deadline = 50
    draft = ""
    for owner, ms, text in [(1, 5, "old"), (2, 10, "Café"), (2, 50, " Luna")]:
        if owner != active:
            print("stale", owner)
        elif ms >= deadline:
            print("expired", owner)
            break
        else:
            draft += text
    print("draft", draft)

asyncio.run(main())`,
    exercise: "Move the last arrival from 50 to 49 milliseconds. Add another old event at 12 milliseconds. Run once with the owner check and once without it. Restore the guard and explain why the draft must remain provisional.",
    stretch: "Replace the explicit cancel call and await with await asyncio.wait_for(task, timeout=0.05) inside the try block. Catch asyncio.TimeoutError. Confirm the cleanup still runs and explain what would happen if a blocking read occupied the event loop.",
    verify: "Cleanup precedes cancelled. Request 1 is stale, 2 expires at 50 and only Café remains. At 49 the draft reads Café Luna. Without filtering, old text leaks in. Neither run received a completion event.",
    questions: [
      ["Why await a cancelled task?", "The cancellation request is cooperative. Awaiting lets cleanup run and exposes the task’s final outcome."],
      ["Why check an ID after cancellation?", "Already queued callbacks may still arrive. Only the active request may update its draft."],
    ],
  },
  {
    code: `# Each simulated attempt costs 100 ms. Delays use a virtual clock.
def fetch(outcomes, budget=900):
    elapsed = 0
    for attempt, status in enumerate(outcomes, 1):
        if elapsed + 100 > budget:
            return "deadline", attempt - 1, elapsed
        elapsed += 100
        if status == 200:
            return "ok", attempt, elapsed
        if status not in ("timeout", 503):
            return "stop", attempt, elapsed
        if attempt == 3:
            return "exhausted", attempt, elapsed
        delay = 100 * 2 ** (attempt - 1)
        if elapsed + delay + 100 > budget:
            return "deadline", attempt, elapsed
        elapsed += delay
    raise ValueError("missing simulated outcome")

print(fetch(["timeout", 503, 200]))
print(fetch([400, 200]))
print(fetch([503, 503, 503, 200]))
print(fetch([503, 503, 200], budget=550))`,
    exercise: "Trace elapsed time after each attempt and delay. Test budgets of 599 and 600 on the first sequence. Replace 400 with 401 and verify no second call occurs. Explain why these tests use a virtual clock.",
    stretch: "Model a 503 with a Retry-After delay of one second. Treat that as the minimum wait and reject the retry when it cannot fit. Add a seeded random delay for several clients and compare their next start times.",
    verify: "The first sequence succeeds on call three at 600 ms. A bad request stops at 100. Three 503s exhaust the cap at 600. A budget of 550 or 599 stops after two calls at 300. Exactly 600 permits success.",
    questions: [
      ["Why cap elapsed time as well as attempts?", "Slow reads and waiting between attempts can exhaust the user’s time budget even with few calls."],
      ["Why avoid blindly retrying a timeout?", "The server might have completed work even though the client missed the response. Check whether repeating the operation is safe."],
    ],
  },
  {
    code: chatStream + "\n" + followUp + String.raw`
def replay(schedule, deadline=50):
    def reads():
        for ms, data in schedule:
            if ms >= deadline:
                raise TimeoutError("deadline")
            yield data

    draft = ""
    try:
        for text, done in events(reads()):
            draft += text
            if done:
                return "complete", draft
    except (ValueError, TimeoutError, KeyError, TypeError) as error:
        return "failed: " + str(error), draft

first = frame("Café")
last = frame(" Luna.", True)
history = []
for schedule in [
    [(5, first), (15, last[:-4])],
    [(5, first), (60, last)],
    [(5, first), (20, last)],
]:
    # Each row represents a separate user-initiated attempt.
    state, draft = replay(schedule)
    print(state, repr(draft))
    if state == "complete":
        history.append((question, draft))
        break
print(history)`,
    exercise: "Add a stream that returns an error object after the first event and one that ends cleanly without done. Move the late event to exactly 50. Assert that only a completed replacement reaches history. Demonstrate the duplicate prefix you would see if drafts were appended across attempts.",
    stretch: "Record attempt ID, elapsed time, reason and visible character count without logging text. Add Day 26’s stale event after a retry starts. Decide when Day 27’s bounded retry is safe, and require explicit restart once any text was shown.",
    verify: "The first two drafts stop at Café with partial record and deadline. The third produces Café Luna. once in a single saved pair. An error object surfaces its message, an unfinished stream reports missing done and 50 still expires.",
    questions: [
      ["What must survive a failed stream?", "Preserve completed history and keep the pending question available for retry. Mark the partial answer failed outside history."],
      ["Why is restarting different from resuming?", "A fresh generation may repeat or change earlier words. Only a protocol with a supported continuation position can reliably resume the same stream."],
    ],
  },
  {
    code: chatStream + chatbot,
    exercise: "Trace the request for the third turn, including every role. Replace the first saved location with Gate 4 before asking for it again. Then inject an error record after a draft and explicitly restart the question.",
    stretch: "Simulate a reader that delivers a late final line after Stop. Check ownership immediately before updating the display or history. Describe where a live adapter would close its HTTP response.",
    verify: "The release replay saves pairs 1, 2 and 3. The fourth displays Checking and is cancelled at three pairs. A fresh session starts at zero and a silent read expires at zero. A failed attempt adds no pair.",
    questions: [
      ["When does a fragment become conversation history?", "Only the current attempt can commit a completed user and assistant pair. Visible fragments belong to the draft."],
      ["What expires when the provider goes silent?", "The pending read has an idle timeout. Each successful read starts a new interval. A total request deadline would also bound a slow trickle."],
    ],
  },
  {
    code: releaseCheck,
    exercise: "Run the two-file clean-folder release in the lesson. Save the actual transcript, check it and record a short terminal demo explaining one failure. In a copy change cancelled 3 to cancelled 4.",
    stretch: "Remove only the first Café draft line. Explain why checking the final session counts alone would approve a broken streaming display.",
    verify: "The original capture passes. An extra committed turn raises check session outcomes. A missing partial update raises check displayed drafts.",
    questions: [
      ["Which input makes the check evidence about this release?", "Pass the transcript captured from the clean run. Running with no path checks only the built-in example."],
      ["Why record the execution mode?", "An offline replay proves client behavior on known bytes. To assess a live model, record its version, request, output and timing separately."],
    ],
  },
  {
    code: shopFaq + `
# Read the coordinate of each question along the pickup axis.
queries = {"collection point": [4, 0, 3], "when will money return": [0, 5, 0]}
for text, coordinates in queries.items():
    overlap = sum(x*y for x, y in zip(coordinates, vectors["P"]))
    print(text, "pickup overlap", overlap)
print("P", faqs["P"])`,
    exercise: "Choose the passage that supports each query before inspecting the vectors. Assign coordinates to “Can I collect this Sunday?” and underline the words in P that would support an opening-hours answer.",
    stretch: "Change the units on the pickup axis by a factor of ten for the queries. Trace what happens to the printed overlaps and explain why a raw score needs a scale convention.",
    verify: "The pickup overlaps are 4 and 0. The passage supports a location. It supplies no Sunday hours, even if your new query has a large pickup coordinate.",
    questions: [
      ["What gets stored under a passage ID?", "The searchable question and answer, their vector and enough provenance to regenerate it. The ID retrieves the exact supporting text."],
      ["Why embed a new query with the same model?", "Its coordinates must use the same learned space as the passages. Two models can produce the same dimension count with different meanings."],
    ],
  },
  {
    code: cosineMath + `
pickup = [1, 0, 0]
for v in ([4, 0, 3], [8, 0, 6], pickup, [0, 1, 0], [0, 0, 0]):
    try:
        print(v, cosine(pickup, v))
    except ValueError as error:
        print(v, error)`,
    exercise: "Write the dot product and both lengths for [4,0,3] versus pickup. Scale the first vector by two. Try an opposite direction and a two-coordinate vector.",
    stretch: "Write a failing input for an implementation that silently truncates with zip. Explain how that bug could survive tests on identical vectors.",
    verify: "Both scaled queries score 0.8. Identical and orthogonal unit vectors score 1 and 0. Opposite directions score −1. Zero length and unequal dimensions produce distinct errors.",
    questions: [
      ["Why can doubling a query leave cosine unchanged?", "A positive scale multiplies the numerator and the query length equally. Direction stays fixed."],
      ["Why reject an empty or zero embedding?", "Its norm is zero and it has no direction. Reject it before ranking and inspect the encoder or input."],
    ],
  },
  {
    code: shopFaq + cosineMath + embeddingIndex,
    exercise: "Round-trip the offline index through JSON. Change only the query digest to hand-v2, then restore it and remove one coordinate. Record which guard fails first in each run.",
    stretch: "Run the optional live path and save shop-live.json. Inspect the passage IDs, digest, dimensions and first result. Change an answer and explain which artifacts must be rebuilt.",
    verify: "Replay prints shop-v1 hand-v1 3 and IDs P, R, O. The two incompatible queries fail with model version mismatch and dimension mismatch. Live scores depend on the installed model.",
    questions: [
      ["What belongs in the index manifest?", "Record the corpus revision, embedding model and digest, dimension, stable IDs and the exact passage text used as input."],
      ["Why validate the number of returned rows before assigning IDs?", "An incomplete batch can silently lose a passage when zipped. Reject it before writing an index."],
    ],
  },
  {
    code: shopSearch + `
for case, text, gold, query in cases:
    keyword, semantic = retrieve(text, query)
    print(case, gold, "keyword", keyword, "cosine", [(k, round(s, 3)) for k, s in semantic])`,
    exercise: "Hide the query coordinates and label each query from the passage text. Compare the first ID and score from each method. Count top-one hits only on the three answerable cases and explain every tie.",
    stretch: "Reorder the corpus and rerun. Then remove the word collect from P. Identify which ranking changes and which fixture would have to be regenerated in a live system.",
    verify: "Keyword retrieves the labeled ID first for Q1 and Q4 (2/3). Cosine does so for Q1, Q2 and Q4 (3/3). Q4 has zero lexical overlap with every passage. Report its accidental keyword hit.",
    questions: [
      ["Why keep the keyword baseline?", "It provides a cheap comparison on the same passages and labels. Inspect ties and exact identifiers to see where each method earns its hits."],
      ["How much scoring work does exact cosine search require?", "For N passages of dimension d the scan takes O(Nd). This example also sorts all N scores before slicing three results."],
    ],
  },
  {
    code: shopSearch + `
def decide(score, key, threshold):
    return key if score >= threshold else None

for threshold in (0.80, 0.85, 0.99):
    print("threshold", threshold)
    for case, text, gold, query in cases:
        _, hits = retrieve(text, query)
        key, score = hits[0]
        prediction = decide(score, key, threshold)
        print(case, gold, prediction, round(score, 3))`,
    exercise: "Make a four-row decision table before running. At 0.85 diagnose Q3 and Q4 using their passage text. At 0.99 count correct accepted answers, false matches, missed answers and correct abstentions.",
    stretch: "Write one new answerable and one unsupported pickup query, label them from the corpus, then reserve them for a future model run. Keep development and held-out results in separate tables.",
    verify: "At 0.85 Q3 still returns P and Q4 goes unanswered. At 0.99 only Q2 is accepted correctly. One unsupported question is declined and two supported questions go unanswered.",
    questions: [
      ["Which denominator belongs under accepted-answer precision?", "All accepted answers, including unsupported matches. Report coverage and missed supported questions alongside it."],
      ["What should stay fixed when comparing thresholds?", "Use the same passage snapshot, model, query scores and prewritten relevance judgments. Use fresh labels for an independent evaluation after tuning."],
    ],
  },
  {
    code: faqHelper + String.raw`
# Frozen top scores and raw chat replies. None marks a skipped chat request.
replay = [
    ({"P": .440177, "O": .272139, "R": .169965}, '{"verdict": "SUPPORTED"}'),
    ({"P": .304590, "O": .285342, "R": .255576}, None),
    ({"O": .773945, "P": .354734, "R": .160145}, '{"verdict": "SUPPORTED"}'),
    ({"O": .501929, "P": .348193, "R": .143705}, '{\n  "verdict": "UNKNOWN"\n}'),
]

if __name__ == "__main__":
    if sys.argv[1:2] == ["--live"]:
        from urllib.error import URLError
        try:
            index = json.loads(Path("shop-live.json").read_text(encoding="utf-8"))
            if index["corpus"] != "shop-v1" or index["passages"] != faqs:
                raise ValueError("rebuild the shop-v1 index")
            print("chat digest", model_digest(CHAT))
            questions = [" ".join(sys.argv[2:])] if sys.argv[2:] else QUESTIONS
            for question in questions:
                hits = live_hits(index, question)
                print(question, answer(question, hits, index["passages"], local_chat))
        except (FileNotFoundError, URLError, ValueError) as error:
            raise SystemExit("Local helper failed: " + str(error))
    else:
        for question, (hits, raw) in zip(QUESTIONS, replay, strict=True):
            def saved(messages):
                if raw is None:
                    raise AssertionError("unexpected chat call")
                return raw
            print(question, answer(question, hits, faqs, saved))
`,
    exercise: "Predict which questions call the chat model. Run the replay, label the tracking and third-party pickup cases, then inspect each selected passage. Change the cutoff to 0.50 and account for every changed decision.",
    stretch: "Pass a custom question after --live. Save its reference before the run. Replace the chat reply with a malformed object in replay and check that no citation is emitted.",
    verify: "Pickup returns P and tracking returns O. Both unsupported queries decline. Sunday skips chat entirely. At 0.50 the correct pickup answer is lost.",
    questions: [
      ["Who supplies the citation?", "The application attaches the ID it retrieved after checking the verdict. The quoted answer comes from the stored passage."],
      ["Can an exactly copied answer still be wrong?", "Yes. A model can approve a passage that discusses the topic without answering the specific question. Grade the final pair against human judgments."],
    ],
  },
  {
    code: String.raw`
# Installed GGUF manifests, sizes in bytes. Deployment budget is a scenario.
cards = [
    ("qwen3.5:2b", "Apache-2.0", "Q8_0", 2741192820),
    ("qwen3.5:4b", "Apache-2.0", "Q4_K_M", 3389983735),
]

def candidates(disk_bytes, input_tokens, reply_tokens, configured_window):
    if input_tokens + reply_tokens > configured_window:
        raise ValueError("request exceeds configured window")
    return [tag for tag, license_name, quant, size in cards if size <= disk_bytes]

for budget in (3_000_000_000, 3_500_000_000):
    print(budget, candidates(budget, 650, 200, 1024))
`,
    exercise: "Increase the disk allowance by 500 million bytes. Then raise the input from 650 to 900 tokens. Separate the candidates that fit on disk from requests that fit the window.",
    stretch: "Record the two installed digests and define a comparison with identical passages and questions. State a measurable reason to accept the larger file.",
    verify: "At 3 GB only 2B passes. At 3.5 GB both pass. With 900 input and 200 reserved output tokens a 1,024-token window fails.",
    questions: [
      ["Which model identifier belongs in a reproducibility note?", "Record the installed digest along with the readable tag, quantization and runtime version. A tag can move."],
      ["Which number establishes that a model fits in resident memory?", "Measure it under the intended runtime configuration. The download size helps plan storage and the publisher context is a capability limit."],
    ],
  },
  {
    code: String.raw`
def weight_gib(parameters, bits):
    if parameters <= 0 or bits <= 0:
        raise ValueError("positive sizes required")
    return parameters * bits / 8 / 2**30

# Approximate count from the 2B tag's installed manifest.
for bits in (4, 8):
    print(bits, "bits", round(weight_gib(2_300_000_000, bits), 2), "GiB")
print("artifact", round(2741192820 / 2**30, 2), "GiB")
# Linux ps reports RSS in KiB. One snapshot after the warm CPU request.
print("runner RSS", round(3884852 / 2**20, 2), "GiB")
`,
    exercise: "Calculate each estimate on paper. Compare with the artifact size and the captured RSS. Change the assumed parameter count to 4 billion while holding width fixed.",
    stretch: "Measure a second loaded run and a longer context on your hardware. Record RSS, configured context, reported allocation and whether layers run on a GPU.",
    verify: "Doubling bit width doubles the raw estimate. The original eight-bit estimate is 2.14 GiB and measured runner RSS rounds to 3.70 GiB. Four billion four-bit weights take about 1.86 GiB.",
    questions: [
      ["Why is the raw weight formula only an estimate?", "It assumes a count of parameters all stored at one bit width. Real formats include block metadata and tensors stored at different widths."],
      ["What else changes memory demand at serving time?", "Context state, batch size, parallel requests, allocator buffers and device placement affect the working set. Measure at the intended settings."],
    ],
  },
  {
    code: String.raw`
import json
import os
import sys
from urllib.request import Request, urlopen
import time

def measure(messages):
    request = Request(os.environ.get("OLLAMA_URL", "http://localhost:11434") + "/api/chat",
                      data=json.dumps(chat_request(messages, stream=True)).encode(),
                      headers={"Content-Type": "application/json"})
    parts = []
    first = None
    start = time.perf_counter()
    with urlopen(request, timeout=90) as stream:
        for line in stream:
            event = json.loads(line)
            if "error" in event:
                raise ValueError(event["error"])
            text = event["message"]["content"]
            if text:
                if first is None:
                    first = time.perf_counter() - start
                parts.append(text)
            if event["done"]:
                if first is None or event.get("done_reason") != "stop":
                    raise ValueError("incomplete answer")
                return first, time.perf_counter()-start, event, "".join(parts)
    raise ValueError("missing terminal event")
def report(label, first, wall, event, raw):
    seconds = event["eval_duration"] / 1e9
    if seconds <= 0:
        raise ValueError("no decode duration")
    approved = json.loads(raw) == {"verdict": "SUPPORTED"}
    print(label, "first", round(first, 2), "wall", round(wall, 2),
          "load", round(event["load_duration"]/1e9, 2),
          "tok/s", round(event["eval_count"]/seconds, 2), "approved", approved)

if __name__ == "__main__":
    if sys.argv[1:] == ["--live"]:
        from helper import CHAT, QUESTIONS, api, chat_request, faqs, model_digest, prompt
        print("chat digest", model_digest(CHAT))
        # Use a dedicated practice service. Release only the benchmarked model.
        api("generate", {"model": CHAT, "keep_alive": 0})
        messages = prompt(QUESTIONS[0], faqs["P"])
        for label in ("unloaded", "resident"):
            report(label, *measure(messages))
    else:
        # Client seconds and server nanoseconds from the same two requests.
        for label, first, wall, load, decode in [
            ("unloaded", 5.796136, 6.918834, 3367603873, 1074143982),
            ("resident", 2.284772, 3.382797, 333167557, 1061386335),
        ]:
            event = {"load_duration": load, "eval_count": 9, "eval_duration": decode}
            report(label, first, wall, event, '{"verdict":"SUPPORTED"}')
`,
    exercise: "Recompute both token rates from the terminal events. Compare first-content time with completion time and check each verdict against P. Repeat on your laptop or report the supplied replay as a replay.",
    stretch: "Try a different supported question with its passage. Keep cache state and measurement boundaries explicit. Record any disagreement with the expected verdict before summarizing latency.",
    verify: "The replay reports 8.38 and 8.48 tokens/s. Both approve P. The resident request reaches the final event in 3.38 seconds. A zero decode duration triggers a diagnostic.",
    questions: [
      ["Why time the first nonempty content fragment?", "Connection setup, headers and empty events can arrive before user-visible model output. Use a monotonic client clock and document exactly which event starts or stops it."],
      ["What would make a cold comparison misleading?", "A loaded model, warm file cache, different inputs or a changed device can shift the result. Record the initial state and repeat paired trials."],
    ],
  },
  {
    code: shopFaq + String.raw`
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE document(source_id TEXT PRIMARY KEY NOT NULL, revision TEXT NOT NULL);
CREATE TABLE passage(id TEXT PRIMARY KEY NOT NULL, source_id TEXT NOT NULL
    REFERENCES document(source_id), body TEXT NOT NULL);
""")
with db:
    db.execute("INSERT INTO document VALUES (?,?)", ("shop-faq", "shop-v1"))
    db.executemany("INSERT INTO passage VALUES (?,?,?)",
                   [(key, "shop-faq", body) for key, body in faqs.items()])

def insert(key, source):
    with db:
        db.execute("INSERT INTO passage VALUES (?,?,?)", (key, source, "sample"))

for key, source in [("P", "shop-faq"), ("X", "missing")]:
    try:
        insert(key, source)
    except sqlite3.IntegrityError as error:
        print(key, error.sqlite_errorname)
print(db.execute("""SELECT p.id, d.revision, p.body FROM passage p
                    JOIN document d ON p.source_id = d.source_id
                    WHERE p.id = ?""", ("P",)).fetchone())
`,
    exercise: "Predict the two rejected inserts, run them, then join R to its source. Apply the SQL companion once and repeat the join from a second connection.",
    stretch: "Design a key for two revisions that both contain passage P. Explain which columns a stored citation would need to reproduce the original text.",
    verify: "The duplicate fails on the primary key and the orphan fails on the foreign key. P still resolves to shop-v1 and Café Luna. R resolves to the same revision with the refund text.",
    questions: [
      ["Why keep a foreign key when the importer checks IDs?", "Every writer goes through the database constraint. An independent writer or concurrent operation cannot commit an orphan."],
      ["What do you gain by storing the revision?", "It identifies the source snapshot used for the hit. To reproduce old citations, keep immutable versions or archive their contents."],
    ],
  },
  {
    code: shopFaq + cosineMath + String.raw`
# Validate rows before opening a database transaction.
def stage(rows, dimension=3, encoder="hand-v1"):
    staged = []
    seen = set()
    for key, version, row in rows:
        if key not in faqs or key in seen:
            raise ValueError("check passage ID")
        if version != encoder:
            raise ValueError("encoder mismatch")
        if len(row) != dimension:
            raise ValueError("dimension mismatch")
        cosine(row, row)
        staged.append((key, version, row))
        seen.add(key)
    return staged

batch = [(key, "hand-v1", row) for key, row in vectors.items()]
print("ready", [key for key, _, _ in stage(batch)])
for value in ([1, 0], [0, 0, 0]):
    try:
        stage([("P", "hand-v1", value)])
    except ValueError as error:
        print("rejected", error)
`,
    exercise: "Stage the fixture. Send a mismatched encoder with three coordinates, then a valid encoder with two. Try the dimension and zero-vector updates in the SQL companion.",
    stretch: "Add a second writer that skips staging. Identify which database constraint rejects each bad write. Verify P after each rejected update.",
    verify: "Three rows stage. Invalid width and zero norm produce distinct errors. Database updates fail independently and the original P vector survives.",
    questions: [
      ["Why specify vector(3)?", "It rejects a row with a different dimension at the storage boundary. Three is the width of this teaching fixture."],
      ["Can a dimension constraint detect a changed encoder?", "Two encoders can have identical widths and incompatible geometry. Record and check encoder identity as well."],
    ],
  },
  {
    code: shopSearch + String.raw`
import csv
import sys
from io import StringIO
from math import isclose
from pathlib import Path

def compare(csv_text):
    queries = {case: query for case, _, _, query in cases}
    queries["tie"] = [1, 1, 1]
    rows = list(csv.reader(StringIO(csv_text)))
    expected = [(case, key, 1 - score) for case, query in queries.items()
                for key, score in retrieve("", query)[1]]
    if len(rows) != len(expected):
        raise ValueError("row count mismatch")
    for (case, key, actual), (wanted_case, wanted_key, distance) in zip(rows, expected):
        if (case, key) != (wanted_case, wanted_key):
            raise ValueError("rank mismatch: " + case + "/" + key)
        if not isclose(float(actual), distance, abs_tol=1e-6):
            raise ValueError("distance mismatch: " + case + "/" + key)
    for case in queries:
        print(case, [key for label, key, _ in rows if label == case])

# Captured from PostgreSQL 17.5 / pgvector 0.8.0.
recorded = """Q1,P,0.19999999999999996
Q1,O,0.4
Q1,R,1
Q2,R,0
Q2,O,1
Q2,P,1
Q3,P,0.019419324309079777
Q3,O,0.803883864861816
Q3,R,1
Q4,O,0.19999999999999996
Q4,P,0.4
Q4,R,1
tie,O,0.42264973081037416
tie,P,0.42264973081037416
tie,R,0.42264973081037416
"""
source = Path(sys.argv[1]).read_text() if len(sys.argv) > 1 else recorded
compare(source)
`,
    exercise: "Compare the captured results, then pass your own ranks.csv. Reverse the SQL distance ordering, rerun the export and find the first mismatch. Restore the query before saving the baseline.",
    stretch: "Delete the secondary sort in a copy and vary insertion order. A tie may happen to pass. Explain why only an explicit secondary key guarantees the requested ID order.",
    verify: "All fifteen positions and distances agree within tolerance. Q1 is P, O, R and the tie is O, P, R. A missing row, reversed rank or changed distance fails the checker.",
    questions: [
      ["Why does SQL sort in the opposite direction?", "The operator returns cosine distance. Subtracting similarity from one makes the nearest match the smallest value."],
      ["What must a parity test compare besides membership?", "Compare query identity, order, distances within a tolerance, and ties. A top-three set on three documents hides a fully reversed ranking."],
    ],
  },
];
