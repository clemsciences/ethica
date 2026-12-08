/**
 * Turns the flat list of typed entities returned by `/load/text` into a tree
 * that follows the geometric order of the Ethica:
 *
 *   Pars
 *   ├── Praefatio
 *   ├── Definitiones ── Definitio ── Explicatio
 *   ├── Axiomata ── Axioma
 *   ├── Postulata ── Postulatum
 *   ├── Propositiones ── Propositio
 *   │                    ├── Demonstratio / Aliter
 *   │                    ├── Corollarium ── Demonstratio
 *   │                    └── Scholium
 *   ├── Lemmata (axiomata, definitiones, lemmata of the physical digression)
 *   └── Appendix ── Caput
 *
 * Every node: { key, type, label, paragraphs: string[], children: Node[] }.
 */

const PARS_NUMBERS = { PRIMA: 1, SECUNDA: 2, TERTIA: 3, QUARTA: 4, QUINTA: 5 };
const ROMAN = ["", "I", "II", "III", "IV", "V"];

export const SECTION = {
  PRAEFATIO: "Praefatio",
  DEFINITIONES: "Definitiones",
  AXIOMATA: "Axiomata",
  POSTULATA: "Postulata",
  PROPOSITIONES: "Propositiones",
  LEMMATA: "Lemmata",
  APPENDIX: "Appendix",
};

/** Types that hang under a proposition (or a lemma). */
const DEPENDENTS = new Set(["Demonstratio", "Aliter", "Corollarium", "Scholium"]);

function clean(text) {
  return (text || "").replace(/\s+/g, " ").trim();
}

/** Splits "PROPOSITIO XIV: Mens humana…" into a numeral and the body text. */
function splitHeading(text, word) {
  const re = new RegExp(`^${word}\\s*([IVXLC]+)?\\s*\\.?\\s*:?\\s*`, "i");
  const match = text.match(re);
  if (!match) return { numeral: null, body: text };
  return { numeral: match[1] ? match[1].toUpperCase() : null, body: text.slice(match[0].length) };
}

/** Splits "IV . Per attributum…" into a numeral and the body text. */
function splitNumeral(text) {
  const match = text.match(/^([IVXLC]+)\s*\.\s*/);
  if (!match) return { numeral: null, body: text };
  return { numeral: match[1], body: text.slice(match[0].length) };
}

function parseChapter(chapter) {
  let keyCounter = 0;
  const pars = {
    key: "",
    type: "Pars",
    number: 0,
    label: "",
    subtitle: "",
    paragraphs: [],
    children: [],
  };
  const node = (type, label, paragraphs = [], extra = {}) => ({
    key: `${pars.number || "x"}-${keyCounter++}`,
    type,
    label,
    paragraphs: paragraphs.filter(Boolean),
    children: [],
    ...extra,
  });

  let section = null; // current section node
  let head = null; // current Propositio or Lemma
  let lastDefinition = null;
  let lastScholium = null;
  let expectSubtitle = false;

  const openSection = (kind, label = kind) => {
    section = node("Sectio", label, [], { kind });
    pars.children.push(section);
    head = null;
    lastDefinition = null;
    lastScholium = null;
    return section;
  };
  const ensureSection = (kind) => (section && section.kind === kind ? section : openSection(kind));

  const addDefinition = (text) => {
    if (/^EXPLICATIO\s*:/i.test(text)) {
      const body = text.replace(/^EXPLICATIO\s*:\s*/i, "");
      const explicatio = node("Explicatio", "Explicatio", [body]);
      (lastDefinition || ensureSection(SECTION.DEFINITIONES)).children.push(explicatio);
      return;
    }
    let { numeral, body } = splitHeading(text, "DEFINITIO");
    if (!numeral) ({ numeral, body } = splitNumeral(body));
    const isGeneral = section && /GENERALIS/.test(section.label);
    const label = numeral ? `Definitio ${numeral}` : isGeneral ? "Definitio generalis" : "Definitio";
    lastDefinition = node("Definitio", label, [body]);
    ensureSection(section && section.kind === SECTION.LEMMATA ? SECTION.LEMMATA : SECTION.DEFINITIONES);
    section.children.push(lastDefinition);
  };

  for (const entity of chapter.content) {
    const text = clean(entity.content);
    const type = entity.entityType;
    if (!text) continue;

    switch (type) {
      case "Titulus": {
        const parsMatch = text.match(/^PARS (PRIMA|SECUNDA|TERTIA|QUARTA|QUINTA)\b\s*(.*)$/);
        if (parsMatch) {
          pars.number = PARS_NUMBERS[parsMatch[1]];
          pars.key = `pars-${pars.number}`;
          pars.label = `Pars ${ROMAN[pars.number]}`;
          pars.subtitle = parsMatch[2];
          expectSubtitle = !parsMatch[2];
        } else if (expectSubtitle && /^DE /.test(text)) {
          pars.subtitle = text;
          expectSubtitle = false;
        } else if (/PRÆFATIO|PRAEFATIO/.test(text)) {
          openSection(SECTION.PRAEFATIO);
        } else if (/DEFINITIO/.test(text)) {
          const label = /AFFECTUUM GENERALIS/.test(text)
            ? "Affectuum generalis definitio"
            : /AFFECTUUM/.test(text)
              ? "Affectuum definitiones"
              : SECTION.DEFINITIONES;
          openSection(SECTION.DEFINITIONES, label);
        } else if (/^AXIOMATA$/.test(text)) {
          openSection(SECTION.AXIOMATA);
        } else if (/^POSTULATA$/.test(text)) {
          openSection(SECTION.POSTULATA);
        }
        // Other tituli are the book's running title: ignored.
        break;
      }

      case "TextElement":
      case "Praefatio": {
        // In Pars III the definitions and postulates are glued to the preface.
        if (/^DEFINITIONES\s/.test(text)) {
          openSection(SECTION.DEFINITIONES);
          addDefinition(text.replace(/^DEFINITIONES\s*/, ""));
        } else if (/^POSTULATA\s/.test(text)) {
          openSection(SECTION.POSTULATA);
          const { numeral, body } = splitNumeral(text.replace(/^POSTULATA\s*/, ""));
          section.children.push(node("Postulatum", `Postulatum ${numeral || ""}`.trim(), [body]));
        } else if (section && section.kind === SECTION.DEFINITIONES) {
          addDefinition(text);
        } else if (section && section.kind === SECTION.POSTULATA) {
          const { numeral, body } = splitNumeral(text);
          section.children.push(node("Postulatum", `Postulatum ${numeral || ""}`.trim(), [body]));
        } else {
          ensureSection(SECTION.PRAEFATIO).paragraphs.push(text);
        }
        break;
      }

      case "Definitio":
        addDefinition(text);
        break;

      case "Explicatio":
        addDefinition(text);
        break;

      case "Axioma": {
        const inPropositions = section && (section.kind === SECTION.PROPOSITIONES || section.kind === SECTION.LEMMATA);
        ensureSection(inPropositions ? SECTION.LEMMATA : SECTION.AXIOMATA);
        let { numeral, body } = splitHeading(text, "AXIOMA");
        if (!numeral) ({ numeral, body } = splitNumeral(body));
        section.children.push(node("Axioma", `Axioma ${numeral || ""}`.trim(), [body]));
        head = null;
        break;
      }

      case "Postula": {
        ensureSection(SECTION.POSTULATA);
        const { numeral, body } = splitNumeral(text);
        section.children.push(node("Postulatum", `Postulatum ${numeral || ""}`.trim(), [body]));
        break;
      }

      case "Lemma": {
        ensureSection(SECTION.LEMMATA);
        const { numeral, body } = splitHeading(text, "LEMMA");
        head = node("Lemma", `Lemma ${numeral || ""}`.trim(), [body]);
        section.children.push(head);
        lastScholium = null;
        break;
      }

      case "Propositio": {
        ensureSection(SECTION.PROPOSITIONES);
        const { numeral, body } = splitHeading(text, "PROPOSITIO");
        head = node("Propositio", `Propositio ${numeral || ""}`.trim(), [body], { numeral });
        section.children.push(head);
        lastScholium = null;
        break;
      }

      case "Demonstratio":
      case "Aliter":
      case "Corollarium":
      case "Scholium": {
        const word = type.toUpperCase();
        const hasHeading = new RegExp(`^${word}`, "i").test(text);
        // Paragraphs that continue a scholium carry no heading.
        if (type === "Scholium" && !hasHeading && lastScholium) {
          lastScholium.paragraphs.push(text);
          break;
        }
        const { numeral, body } = splitHeading(text, word);
        const child = node(type, `${type}${numeral ? ` ${numeral}` : ""}`, [body]);
        if (!head) {
          // Orphan dependent: keep it visible in the current section.
          ensureSection(section ? section.kind : SECTION.PROPOSITIONES).children.push(child);
        } else {
          const last = head.children[head.children.length - 1];
          const proves = type === "Demonstratio" || type === "Aliter";
          // A demonstration right after a corollary proves the corollary.
          if (proves && last && last.type === "Corollarium") last.children.push(child);
          else head.children.push(child);
        }
        lastScholium = type === "Scholium" ? child : null;
        break;
      }

      case "Appendix": {
        const body = text.replace(/^APPENDIX\s*:?\s*/i, "");
        ensureSection(SECTION.APPENDIX).paragraphs.push(body);
        break;
      }

      case "Caput": {
        ensureSection(SECTION.APPENDIX);
        const { numeral, body } = splitHeading(text, "CAPUT");
        section.children.push(node("Caput", `Caput ${numeral || ""}`.trim(), [body]));
        break;
      }

      case "Finis":
        pars.children.push(node("Finis", text.replace(/\.$/, "")));
        section = null;
        head = null;
        break;

      default:
        ensureSection(SECTION.PRAEFATIO).paragraphs.push(text);
    }
  }

  // Give each block of propositions its range, e.g. "Propositiones XIV–XLIX".
  for (const child of pars.children) {
    if (child.kind !== SECTION.PROPOSITIONES) continue;
    const numerals = child.children.filter((c) => c.numeral).map((c) => c.numeral);
    if (numerals.length) {
      const first = numerals[0];
      const last = numerals[numerals.length - 1];
      child.label = first === last ? `Propositio ${first}` : `Propositiones ${first}–${last}`;
    }
  }

  return pars;
}

export function buildTree(chapters) {
  return chapters
    .map(parseChapter)
    .filter((pars) => pars.number > 0)
    .sort((a, b) => a.number - b.number);
}

/** Depth-first walk. */
export function* walk(nodes, ancestors = []) {
  for (const n of nodes) {
    yield [n, ancestors];
    yield* walk(n.children, [...ancestors, n]);
  }
}
