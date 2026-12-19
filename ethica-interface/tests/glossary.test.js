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

test("every interface text exists in every language of the selector", async () => {
  const { PAGE_TEXTS } = await import("../src/data/pageTexts.js");
  const keys = Object.keys(PAGE_TEXTS.en).sort();
  for (const { code } of LANGUAGES) {
    const texts = PAGE_TEXTS[code];
    assert.ok(texts, `missing language ${code}`);
    assert.deepEqual(Object.keys(texts).sort(), keys, `${code}: not the same texts as English`);
    for (const key of keys) {
      const value = texts[key];
      if (typeof value === "function") assert.ok(value(3).length > 0, `${code}.${key}`);
      else if (typeof value === "object") assert.ok(value.before && value.term && value.after, `${code}.${key}`);
      else assert.ok(value.length > 0, `${code}.${key}`);
    }
    assert.match(texts.glossariumIntro(GLOSSARY.length), new RegExp(`^${GLOSSARY.length} `), `${code}: count first`);
  }
});

test("Polish nouns agree with the number", async () => {
  const { PAGE_TEXTS } = await import("../src/data/pageTexts.js");
  const pl = PAGE_TEXTS.pl;
  assert.match(pl.glossariumIntro(94), /^94 trudne słowa/);
  assert.match(pl.glossariumIntro(95), /^95 trudnych słów/);
  assert.match(pl.glossariumIntro(112), /^112 trudnych słów/);
  assert.equal(pl.matches(1), "Znaleziono 1 fragment.");
  assert.equal(pl.matches(3), "Znaleziono 3 fragmenty.");
  assert.equal(pl.matches(13), "Znaleziono 13 fragmentów.");
  assert.equal(pl.matches(22), "Znaleziono 22 fragmenty.");
});
