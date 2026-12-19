import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { GLOSSARY, LANGUAGES } from "../src/data/glossary.js";
import { createMatcher } from "../src/logic/glossaryMatcher.js";

const { segment } = createMatcher(GLOSSARY);
const data = JSON.parse(readFileSync(new URL("./fixtures/text.json", import.meta.url), "utf8"));
const fullText = data.content.flatMap((c) => c.content.map((e) => e.content));

test("every entry has the eight translations", () => {
  for (const entry of GLOSSARY) {
    for (const { code } of LANGUAGES) assert.ok(entry.t[code], `${entry.lemma}: missing ${code}`);
  }
});

test("segments join back to the original text", () => {
  for (const p of fullText) {
    assert.equal(segment(p, { grammatica: true }).map((s) => s.text).join(""), p);
  }
});

test("phrases win over single words, ligatures are understood", () => {
  const s = segment("Per causam sui intelligo et sub specie æternitatis concipit.");
  const hits = s.filter((x) => x.entry).map((x) => [x.text, x.entry.lemma]);
  assert.deepEqual(hits, [
    ["causam sui", "causa sui"],
    ["sub specie æternitatis", "sub specie æternitatis"],
    ["concipit", "concipio"],
  ]);
});

test("function words only on demand", () => {
  assert.equal(segment("quatenus").filter((x) => x.entry).length, 0);
  assert.equal(segment("quatenus", { grammatica: true }).filter((x) => x.entry).length, 1);
});

test("every highlightable entry occurs in the Ethica", () => {
  const counts = new Map();
  for (const p of fullText) {
    for (const s of segment(p, { grammatica: true })) {
      if (s.entry) counts.set(s.entry.lemma, (counts.get(s.entry.lemma) || 0) + 1);
    }
  }
  const missing = GLOSSARY.filter((e) => e.match.length && !counts.get(e.lemma)).map((e) => e.lemma);
  assert.deepEqual(missing, []);
});

test("the page texts exist in every language of the selector", async () => {
  const { TEXTUS_INTRO, GLOSSARIUM_INTRO, GLOSSARIUM_SEARCH } = await import("../src/data/pageTexts.js");
  for (const { code } of LANGUAGES) {
    const t = TEXTUS_INTRO[code];
    assert.ok(t?.before && t.term && t.after, `Textus intro: missing ${code}`);
    assert.match(GLOSSARIUM_INTRO[code]?.(GLOSSARY.length) ?? "", new RegExp(`^${GLOSSARY.length} `), `Glossarium intro: ${code}`);
    assert.ok(GLOSSARIUM_SEARCH[code], `Glossarium search: missing ${code}`);
  }
  assert.match(GLOSSARIUM_INTRO.pl(94), /^94 trudne słowa/);
  assert.match(GLOSSARIUM_INTRO.pl(95), /^95 trudnych słów/);
  assert.match(GLOSSARIUM_INTRO.pl(112), /^112 trudnych słów/);
});
