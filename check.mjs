import assert from "node:assert/strict";
import { keywordBaseline, retrieve } from "./retrieval.mjs";

const cases = [
  ["How much space is left on the drive that contains my Downloads folder?", ["GNU-DF:v1"]],
  ["How much space does my Downloads folder use?", ["GNU-DU:v1"]],
  ["Is there any room left on my Linux drive?", ["GNU-DF:v1"]],
  ["How big is my Downloads directory?", ["GNU-DU:v1"]],
  ["What command shows free storage on Ubuntu?", ["GNU-DF:v1"]],
  ["What is taking up space in my Downloads folder?", ["GNU-DU:v1"]],
  ["What is the difference between df and du?", ["GNU-DF:v1", "GNU-DU:v1"]],
  ["How do I reset my Ubuntu password?", []],
  ["How do I delete files to free space on my Linux drive?", []],
  ["How much RAM do I have?", []]
];

const ids = notes => notes.map(note => note.id);
let matched = 0;
let baselineMatched = 0;
for (const [question, expected] of cases) {
  const actual = retrieve(question);
  const baseline = ids(keywordBaseline(question));
  assert.deepEqual(ids(actual), expected, question);
  for (const note of actual) {
    assert.match(note.command, /^(df -h|du -sh) ~\/Downloads$/);
    assert.equal(new URL(note.url).hostname, "www.gnu.org");
    assert.ok(note.explanation);
  }
  matched++;
  if (JSON.stringify(baseline) === JSON.stringify(expected)) baselineMatched++;
  console.log(JSON.stringify({ question, expected, actual: ids(actual), baseline }));
}
console.log(`Phrase matching: ${matched}/${cases.length}. Keyword baseline: ${baselineMatched}/${cases.length}.`);

const scopeChecks = [
  ["How can I free space on my Linux drive?", []],
  ["How do I free space by compressing my Downloads folder?", []],
  ["How much free space is on my Linux drive?", ["GNU-DF:v1"]],
  ["How much storage is available on the filesystem that holds Downloads?", ["GNU-DF:v1"]],
  ["Is my disk full?", ["GNU-DF:v1"]],
  ["is my disk full", ["GNU-DF:v1"]],
  ["how much free space on my linux drive", ["GNU-DF:v1"]],
  ["How much disk space do I have?", ["GNU-DF:v1"]],
  ["How much space do I have on my Linux drive?", ["GNU-DF:v1"]],
  ["How much free space do I have on /home?", ["GNU-DF:v1"]],
  ["How much space does /var/log use?", ["GNU-DU:v1"]],
  ["What’s the weather forecast for DF?", []]
];

for (const [question, expected] of scopeChecks) {
  const actual = ids(retrieve(question));
  assert.deepEqual(actual, expected, question);
  console.log(JSON.stringify({ question, expected, actual }));
}
console.log(`Measurement and reclaiming regression checks: ${scopeChecks.length}/${scopeChecks.length}.`);
