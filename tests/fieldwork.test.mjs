import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { lessons } from "../data/course.ts";
import { groups } from "../data/topics.ts";
import { projects } from "../data/projects.ts";
import { examples, starters } from "../data/fieldwork.ts";

test("each lesson links to specific reading, earlier skills and distinct evidence", () => {
  assert.equal(new Set(lessons.map(l => l.output)).size, 120);
  for (const l of lessons) {
    assert.ok(l.task && l.check && l.output && l.section && l.source, l.title);
    assert.ok(l.subtopics.length >= 2 && l.subtopics.every(Boolean), l.title);
    assert.equal(new URL(l.url).protocol, "https:");
    assert.equal(l.prerequisites.length === 0, l.day === 1);
    for (const id of l.prerequisites) {
      assert.ok(lessons[Number(id) - 1]?.id === id && Number(id) < l.day, l.title);
    }
  }
  assert.ok(lessons[42].prerequisites.includes("42"));
  assert.ok(lessons[58].prerequisites.includes("43"));
});

test("the 16 subject groups partition the syllabus and cover all six milestones", () => {
  assert.equal(groups.length, 16);
  assert.equal(groups[0].start, 1);
  assert.deepEqual([...new Set(groups.map(g => g.project))], projects.map(p => p.day));
  for (const [i, group] of groups.entries()) {
    const end = (groups[i + 1]?.start ?? 121) - 1;
    assert.ok(group.start <= end);
    assert.equal(lessons[group.start - 1].month, lessons[end - 1].month);
    assert.ok(group.skills.length);
    for (const [day, role, topic] of group.skills) {
      assert.ok(lessons[day - 1] && day <= group.project, topic);
      assert.ok(["Prerequisite", "Worked example", "Optional"].includes(role));
      if (role === "Worked example") assert.ok(examples[day], topic);
    }
  }
});

test("local starters have runnable files, dependencies and checks", () => {
  const files = new Set(["skills/Dockerfile", "faq/43-index.sql"]);
  for (const [key, item] of Object.entries(starters)) {
    assert.ok(lessons[Number(key)-1] && item.packages && item.check);
    files.add("skills/" + item.file);
  }
  for (const path of files) {
    assert.ok(existsSync(new URL("../public/examples/" + path, import.meta.url)), path);
  }
  for (const item of Object.values(examples)) {
    if (item.link) assert.equal(new URL(item.link[1]).protocol, "https:");
  }
});
