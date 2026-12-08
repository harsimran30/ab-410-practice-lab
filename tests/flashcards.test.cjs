const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const {skills, flashcards} = vm.runInNewContext(
  [read("objectives.js"), read("flashcards/cards.js"), "({skills, flashcards})"].join("\n")
);

test("the library covers every practice objective with distinct, sourced concept cards", () => {
  assert.deepEqual(Object.keys(flashcards).sort(), Object.keys(skills).sort());
  const cards = Object.values(flashcards).flat();
  assert.ok(cards.length >= 50);
  for (const [key, entries] of Object.entries(flashcards)) {
    assert.ok(entries.length > 0, `Empty objective: ${key}`);
    for (const {title, explanation, example, source} of entries) {
      assert.ok([title, explanation, example].every(text => typeof text === "string" && text.trim()));
      assert.match(source, /^[a-z0-9-]+(?:\/[a-z0-9-]+)+$/, `Expected a Learn article path for ${title}`);
    }
  }
  for (const field of ["title", "explanation", "example"]) {
    assert.equal(new Set(cards.map(card => card[field].trim().toLowerCase())).size, cards.length, `Duplicate ${field}`);
  }
});
