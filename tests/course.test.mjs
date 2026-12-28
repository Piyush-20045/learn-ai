import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { lessons } from "../data/course.ts";
import { practice } from "../data/practice.ts";
import { labs } from "../data/labs.ts";
import { nextReview, dateKey } from "../lib/schedule.ts";

test("120 ordered days with unique routes and a weekly lab", () => {
  assert.equal(lessons.length, 120);
  assert.equal(new Set(lessons.map((l) => l.slug)).size, 120);
  for (const l of lessons) {
    assert.ok(l.check && l.task && l.title);
    assert.equal(Boolean(l.review), l.day % 7 === 0);
    assert.equal(new URL(l.url).protocol, "https:");
    assert.equal(l.title.startsWith("Week "), l.day % 7 === 0);
    const lab = labs[l.day - 1];
    assert.equal(l.status, lab ? "Guided" : "Self-study");
    const cards = lab?.questions ?? practice[l.day];
    assert.equal(cards.length, 2);
    assert.ok(cards.every(([question, answer]) => question && answer));
  }
});
test("two months of intervals use local days", () => {
  const start = new Date(2026, 2, 7, 23, 59);
  assert.equal(dateKey(start, 1), "2026-03-08");
  let step = 0,
    last = 1;
  for (const n of [3, 7, 14, 30, 60]) {
    const r = nextReview(step, "Good", new Date(2026, 2, 7 + last, 23, 59));
    assert.equal(r.due, dateKey(start, n));
    last = n;
    step = r.step;
  }
  assert.equal(
    nextReview(4, "Again", new Date(2026, 11, 31)).due,
    "2027-01-01",
  );
  assert.equal(nextReview(2, "Easy").step, 4);
  assert.equal(nextReview(2, "Hard").step, 1);
});
test("all published Python examples run", () => {
  const expected = [
    "billing",
    "pay now",
    "1 billing\n2 access",
    "1 4\n2 9",
    "1 ok\n2 syntax\n3 field\n4 field",
    "",
    "[('money back', 'billing')]",
    "billing",
    "0.5 1",
    "104",
    "7.36",
    "0.5 0.867\n2 0.506",
    "billing",
    "replay billing True",
    "A billing billing billing\nB access access access\nC unknown unknown unknown\nD billing unknown billing\nE unknown billing billing",
    "correct 4 4 out of 5",
    "C unknown unknown access",
    "A correct\nB correct\nC correct\nD invalid\nE wrong",
    "C review uncertain\nB review missing\nD review extra\nE review invalid\nA billing accepted\nreview minutes 8",
    "majority 4 / 10 invalid 0 reviews 0 misses {'billing': 0, 'access': 3, 'unknown': 3}\nrules 6 / 10 invalid 0 reviews 7 misses {'billing': 2, 'access': 2, 'unknown': 0}\nreplay 6 / 10 invalid 3 reviews 5 misses {'billing': 3, 'access': 0, 'unknown': 1}",
    "v2 4 / 5\nv3 3 / 5\nC regression unknown unknown access\nE still wrong unknown billing billing",
    "A ['system', 'user', 'assistant', 'user'] Order 7 is at Café Luna.\nB ['system', 'user', 'assistant', 'user'] Train 8 is at platform 3.\nnew ['system', 'user'] Use only this chat. Ask if unsure.",
    "Where is it? (['account details', 'order at Café Luna'], 34)\n([], 0)",
    "'Café' False\n' Luna' False\n'.' True\nCafé Luna.",
    "pending\nstreaming 'Caf\\xe9'\nfailed 'Caf\\xe9'\npending\nstreaming 'Caf\\xe9'\ncomplete 'Caf\\xe9 Luna.'\nsaved 1",
    "reader closed\ncancelled\nstale 1\nexpired 2\ndraft Café",
    "('ok', 3, 600)\n('stop', 1, 100)\n('exhausted', 3, 600)\n('deadline', 2, 300)",
    "failed: partial record 'Café'\nfailed: deadline 'Café'\ncomplete 'Café Luna.'\n[('Where is it?', 'Café Luna.')]",
    "draft Ready for pickup.\nsaved 1\ndraft Café\ndraft Café Luna.\nsaved 2\ndraft Café Luna.\nsaved 3\ndraft Checking\ncancelled 3\nnew 0\ndraft Checking\nidle timeout 0",
    "PASS: 3 saved, fourth cancelled, fresh session empty, silent read expired",
    "collection point pickup overlap 4\nwhen will money return pickup overlap 0\nP Pickup location? Collect at Café Luna.",
    "[4, 0, 3] 0.8\n[8, 0, 6] 0.8\n[1, 0, 0] 1.0\n[0, 1, 0] 0.0\n[0, 0, 0] zero vector",
    "shop-v1 hand-v1 3 ['P', 'R', 'O']",
    "Q1 P keyword [('P', 1), ('O', 0), ('R', 0)] cosine [('P', 0.8), ('O', 0.6), ('R', 0.0)]\nQ2 R keyword [('O', 0), ('P', 0), ('R', 0)] cosine [('R', 1.0), ('O', 0.0), ('P', 0.0)]\nQ3 None keyword [('P', 1), ('O', 0), ('R', 0)] cosine [('P', 0.981), ('O', 0.196), ('R', 0.0)]\nQ4 O keyword [('O', 0), ('P', 0), ('R', 0)] cosine [('O', 0.8), ('P', 0.6), ('R', 0.0)]",
    "threshold 0.8\nQ1 P P 0.8\nQ2 R R 1.0\nQ3 None P 0.981\nQ4 O O 0.8\nthreshold 0.85\nQ1 P None 0.8\nQ2 R R 1.0\nQ3 None P 0.981\nQ4 O None 0.8\nthreshold 0.99\nQ1 P None 0.8\nQ2 R R 1.0\nQ3 None None 0.981\nQ4 O None 0.8",
    "Where can I collect it? ('P', 'Collect at Café Luna.')\nCan I collect it on Sunday? (None, 'No supported answer.')\nWhere do I track my parcel? ('O', 'Track the parcel in your account.')\nCan someone else collect my order? (None, 'No supported answer.')",
    "3000000000 ['qwen3.5:2b']\n3500000000 ['qwen3.5:2b', 'qwen3.5:4b']",
    "4 bits 1.07 GiB\n8 bits 2.14 GiB\nartifact 2.55 GiB\nrunner RSS 3.7 GiB",
    "unloaded first 5.8 wall 6.92 load 3.37 tok/s 8.38 approved True\nresident first 2.28 wall 3.38 load 0.33 tok/s 8.48 approved True",
    "P SQLITE_CONSTRAINT_PRIMARYKEY\nX SQLITE_CONSTRAINT_FOREIGNKEY\n('P', 'shop-v1', 'Pickup location? Collect at Café Luna.')",
    "ready ['P', 'R', 'O']\nrejected dimension mismatch\nrejected zero vector",
    "Q1 ['P', 'O', 'R']\nQ2 ['R', 'O', 'P']\nQ3 ['P', 'O', 'R']\nQ4 ['O', 'P', 'R']\ntie ['O', 'P', 'R']",
  ];
  assert.deepEqual(
    labs.map((l) =>
      execFileSync("python3", ["-c", l.code], {
        encoding: "utf8",
        env: { ...process.env, OLLAMA_MODEL: "" },
      }).trim(),
    ),
    expected,
  );
});

test("a malformed unknown costs accuracy without adding review work", () => {
  const output = execFileSync("python3", ["-c", labs[19].code + `
replay["T9"] = "{}"
report("corrupt", model)`], { encoding: "utf8" });
  assert.match(output, /corrupt 5 \/ 10 invalid 4 reviews 5 misses .*'unknown': 2/);
});

test("a tied score can hide a regression and missing IDs stop grading", () => {
  const run = (change) => execFileSync("python3", [
    "-c", labs[20].code.replace("gold = ", change + "\ngold = "),
  ], { encoding: "utf8", stdio: "pipe" });
  assert.equal(run('v3["E"] = "unknown"').trim(),
    "v2 4 / 5\nv3 4 / 5\nC regression unknown unknown access\nE fix unknown billing unknown");
  assert.throws(() => run('del v3["D"]'), /check run IDs/);
});

function checkLab(day, assertions) {
  execFileSync("python3", ["-c", labs[day - 1].code + "\n" + assertions], {
    timeout: 5000,
  });
}

test("Day 10 fits exactly 704 question tokens after dropping all history", () => {
  checkLab(10, `
assert remaining(1024, 120, 600 - 60, 200) - 130 == 34
assert [remaining(1024, 120, 0, 200) - n for n in (703, 704, 705)] == [1, 0, -1]`);
});

test("history stays isolated and only complete turns fit the budget", () => {
  checkLab(22, `
sessions["A"].append(("Correction", "Gate 4"))
assert len(messages("A", question)) == len(messages("A", question)) == 6
assert "Gate 4" not in str(messages("B", question))
assert len(messages("new", question)) == 2`);
  checkLab(23, `
assert trim(history, 104)[1] == 0
assert trim(history, 465) == ([], 239)
assert trim(history, 364, reply=300)[0] == ["order at Café Luna"]
assert trim(history, 365, reply=300)[0] == []
try:
    trim(history, 705)
except ValueError as error:
    assert str(error) == "shorten question"
else:
    raise AssertionError("oversized question accepted")`);
});

test("all byte splits produce the same events and failed drafts stay provisional", () => {
  checkLab(24, `
for i in range(len(wire) + 1):
    assert list(events([wire[:i], wire[i:]])) == [
        ("Café", False), (" Luna", False), (".", True)]
assert list(events([wire[i:i+1] for i in range(len(wire))])) == list(events([wire]))`);
  checkLab(25, `
assert display([]) is None
assert display([("partial", False)]) is None
assert history == ["Café Luna."]`);
  checkLab(27, `
assert fetch(["timeout", 503, 200], 599) == ("deadline", 2, 300)
assert fetch(["timeout", 503, 200], 600) == ("ok", 3, 600)
assert fetch([401, 200]) == ("stop", 1, 100)`);
  checkLab(28, String.raw`
assert replay([(5, first)]) == ("failed: missing done", "Café")
assert replay([(5, first), (50, last)]) == ("failed: deadline", "Café")
assert replay([(5, first), (49, last)]) == ("complete", "Café Luna.")
assert replay([(5, first + b'{"error":"busy"}\n')]) == ("failed: busy", "Café")
limited = b'{"message":{"content":""},"done":true,"done_reason":"length"}\n'
assert replay([(5, limited)])[0] == "failed: unfinished generation"
assert history == [(question, "Café Luna.")]`);
});

test("interrupted, malformed and superseded attempts cannot commit history", () => {
  checkLab(29, String.raw`
async def boundaries():
    session = Session()
    def chunks(parts):
        def connect(messages):
            reader = asyncio.StreamReader()
            for part in parts:
                reader.feed_data(part)
            reader.feed_eof()
            return reader
        return connect
    prefix = frame("Café")
    split = prefix.index("é".encode()) + 1
    for tail, reason in [(b'{"error":"busy"}\n', "busy"), (b'{', "partial record"),
                         (b'', "missing done")]:
        try:
            await session.start("Pickup?", chunks([prefix[:split], prefix[split:], tail]))
        except ValueError as error:
            assert str(error) == reason
        else:
            raise AssertionError("failed attempt succeeded")
        assert session.draft == "Café" and session.history == []

    waiting = asyncio.Event()
    class LateReader:
        async def readline(self):
            waiting.set()
            try:
                await asyncio.Future()
            except asyncio.CancelledError:
                return frame("obsolete", True)
    old = session.start("Old?", lambda _: LateReader())
    await waiting.wait()
    await session.start("Retry?", chunks([frame("accepted", True) * 2]))
    with suppress(asyncio.CancelledError):
        await old
    # Also replay a queued stale completion directly at the ownership check.
    await session.read(object(), [{"content": "Old?"}], chunks([frame("obsolete", True)]), 1)
    assert session.history == [("Retry?", "accepted")] and session.draft == "accepted"
    assert len(session.messages("?", budget=240)) == 2
    assert len(session.messages("?")) == 4
    try:
        session.messages("x"*1024)
    except ValueError as error:
        assert str(error) == "shorten question"
    else:
        raise AssertionError("oversized question accepted")
asyncio.run(boundaries())`);
});

test("release checker detects a bad outcome and a missing partial update", () => {
  checkLab(30, `
for old, new, reason in [("cancelled 3", "cancelled 4", "check session outcomes"),
                         ("draft Café\\n", "", "check displayed drafts")]:
    try:
        verify(fixture.replace(old, new))
    except ValueError as error:
        assert reason in str(error)
    else:
        raise AssertionError("corrupt release passed")`);
});

test("incompatible embeddings cannot enter an index or query it", () => {
  checkLab(33, `
for operation, reason in [
    (lambda: build("m", "v", [[1]]), "row count mismatch"),
    (lambda: build("m", "v", [[1], [0, 1], [1]]), "dimension mismatch"),
    (lambda: build("m", "v", [[1], [0], [1]]), "zero vector"),
    (lambda: build("m", "v", [[1], [float("nan")], [1]]), "nonfinite coordinate"),
    (lambda: check_query(index, "illustrative", "hand-v2", [4, 0, 3]), "model version mismatch"),
    (lambda: check_query(index, "illustrative", "hand-v1", [4, 0]), "dimension mismatch"),
]:
    try:
        operation()
    except ValueError as error:
        assert str(error) == reason
    else:
        raise AssertionError("invalid vector accepted")
assert cosine([-1, 0], [1, 0]) == -1`);
});

test("ties use stable IDs and the acceptance boundary includes equality", () => {
  checkLab(35, `
faqs = dict(reversed(list(faqs.items())))
assert retrieve("missing", [1, 1, 1])[0] == [("O", 0), ("P", 0), ("R", 0)]
assert [key for key, _ in retrieve("missing", [1, 1, 1])[1]] == ["O", "P", "R"]
assert decide(0.8, "P", 0.8) == "P" and decide(0.8, "P", 0.85) is None`);
});

test("FAQ fallback skips generation below the gate and rejects invalid verdicts", () => {
  checkLab(36, `
def unexpected(_):
    raise AssertionError("called chat below cutoff")
assert answer(QUESTIONS[1], {"P": 0.3999}, faqs, unexpected) == (None, UNKNOWN)
for raw in ("bad json", '["SUPPORTED"]', '{"verdict":"UNKNOWN"}',
            '{"verdict":"SUPPORTED","extra":true}'):
    assert answer(QUESTIONS[0], {"P": 0.4}, faqs, lambda _: raw) == (None, UNKNOWN)
assert answer(QUESTIONS[0], {"P": 0.4}, faqs, lambda _: '{"verdict":"SUPPORTED"}') == (
    "P", "Collect at Café Luna.")`);
});

test("context, weight estimates and timing units have measurable boundaries", () => {
  checkLab(37, `
assert candidates(2741192819, 824, 200, 1024) == []
assert candidates(2741192820, 824, 200, 1024) == ["qwen3.5:2b"]
try:
    candidates(3500000000, 825, 200, 1024)
except ValueError as error:
    assert str(error) == "request exceeds configured window"
else:
    raise AssertionError("overbooked window")`);
  checkLab(38, `assert round(weight_gib(4_000_000_000, 4), 2) == 1.86`);
  checkLab(39, `
try:
    report("bad", 1, 2, {"eval_duration": 0}, "{}")
except ValueError as error:
    assert str(error) == "no decode duration"
else:
    raise AssertionError("invalid benchmark accepted")`);
});

test("passage seed persists and vector staging rejects incompatible batches", () => {
  checkLab(40, `
from pathlib import Path
from tempfile import TemporaryDirectory
with TemporaryDirectory() as folder:
    path = Path(folder) / "practice.db"
    fixture = sqlite3.connect(path)
    fixture.executescript(Path("public/examples/faq/40-passages.sql").read_text())
    fixture.close()
    fixture = sqlite3.connect(path)
    assert dict(fixture.execute("SELECT id, body FROM passage")) == faqs
    assert fixture.execute("SELECT revision FROM document").fetchall() == [("shop-v1",)]
    fixture.close()
assert db.execute("SELECT count(*) FROM passage").fetchone() == (3,)`);
  checkLab(41, `
for extra, reason in [(("Q", "hand-v1", [1,0,0]), "check passage ID"),
                      (("P", "hand-v1", [1,0,0]), "check passage ID"),
                      (("R", "other", [1,0,0]), "encoder mismatch")]:
    try:
        stage([batch[0], extra])
    except ValueError as error:
        assert str(error) == reason
    else:
        raise AssertionError("invalid batch accepted")`);
});

test("SQL parity requires matching cardinality, ordered IDs and distances", () => {
  checkLab(42, `
for changed, reason in [
    (recorded.split("\\n", 1)[1], "row count mismatch"),
    (recorded.replace("Q1,P,", "Q1,R,", 1), "rank mismatch"),
    (recorded.replace("Q2,R,0", "Q2,R,1"), "distance mismatch")
]:
    try:
        compare(changed)
    except ValueError as error:
        assert reason in str(error)
    else:
        raise AssertionError("corrupt ranking accepted")`);
});
