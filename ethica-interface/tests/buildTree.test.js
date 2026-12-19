import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildTree, walk } from "../src/logic/buildTree.js";

// Snapshot of the backend's `/load/text` response.
const data = JSON.parse(readFileSync(new URL("./fixtures/text.json", import.meta.url), "utf8"));
const tree = buildTree(data.content);

test("the five parts come out in order, whatever the server order", () => {
  assert.deepEqual(tree.map((p) => p.label), ["Pars I", "Pars II", "Pars III", "Pars IV", "Pars V"]);
  assert.equal(tree[0].subtitle, "DE DEO");
});

test("each part has the right number of propositions", () => {
  const counts = tree.map((pars) => [...walk(pars.children)].filter(([n]) => n.type === "Propositio").length);
  assert.deepEqual(counts, [36, 49, 59, 73, 42]);
});

test("no paragraph of the text is lost", () => {
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  const allText = [...walk(tree)].map(([n]) => n.paragraphs.join(" ")).join(" ");
  for (const chapter of data.content) {
    for (const entity of chapter.content) {
      if (entity.entityType === "Titulus" || entity.entityType === "Finis") continue;
      // Compare on the last words: headings such as "PROPOSITIO I:" are stripped.
      const body = norm(entity.content)
        .replace(/^[A-ZÆ]{3,}(\s+[A-ZÆ]{3,})*\s*([IVXLC]+)?\s*[.:]?\s*:?\s*/, "")
        .replace(/^[IVXLC]+\s*\.\s*/, "");
      const tail = body.split(" ").slice(-6).join(" ");
      assert.ok(allText.includes(tail), `missing: ${entity.entityType} ${entity.content.slice(0, 60)}`);
    }
  }
});

test("demonstrations hang under their proposition, explanations under their definition", () => {
  const p1 = tree[0].children.find((c) => c.kind === "Propositiones").children[0];
  assert.equal(p1.label, "Propositio I");
  assert.equal(p1.children[0].type, "Demonstratio");
  const d6 = tree[0].children.find((c) => c.kind === "Definitiones").children[5];
  assert.equal(d6.label, "Definitio VI");
  assert.equal(d6.children[0].type, "Explicatio");
});

test("keys are unique", () => {
  const keys = [...walk(tree)].map(([n]) => n.key);
  assert.equal(new Set(keys).size, keys.length);
});
