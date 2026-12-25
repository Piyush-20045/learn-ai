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
v2 = dict(A="billing", B="access", C="unknown", D="billing", E="billing")
v3 = dict(A="billing", B="access", C="access", D="billing", E="billing")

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
    code: labelContract + `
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
];
