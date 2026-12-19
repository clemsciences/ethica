/**
 * Finds glossary terms in a Latin paragraph.
 * `segment(text)` returns [{ text, entry? }] pieces that join back to `text`.
 */

import { normalize } from "./text.js";

function compileToken(token) {
  return token.endsWith("*") ? { prefix: token.slice(0, -1) } : { exact: token };
}

function tokenMatches(pattern, word) {
  return pattern.exact !== undefined ? word === pattern.exact : word.startsWith(pattern.prefix);
}

export function createMatcher(glossary) {
  const exact = new Map(); // single word, exact form
  const prefixes = []; // single word, prefix
  const phrases = []; // several words

  for (const entry of glossary) {
    for (const pattern of entry.match || []) {
      const tokens = pattern.split(/\s+/).map(compileToken);
      if (tokens.length > 1) phrases.push({ entry, tokens });
      else if (tokens[0].exact !== undefined) exact.set(tokens[0].exact, entry);
      else prefixes.push({ entry, prefix: tokens[0].prefix });
    }
  }
  phrases.sort((a, b) => b.tokens.length - a.tokens.length);
  prefixes.sort((a, b) => b.prefix.length - a.prefix.length);

  const matchWord = (word) => {
    if (exact.has(word)) return exact.get(word);
    const hit = prefixes.find((p) => word.startsWith(p.prefix));
    return hit ? hit.entry : null;
  };

  /**
   * @param {string} text
   * @param {{ grammatica?: boolean }} options  include function words
   */
  function segment(text, { grammatica = false } = {}) {
    // Alternating [separator, word, separator, word, …, separator].
    const parts = text.split(/([A-Za-zÀ-ÿÆæŒœ]+)/);
    const words = [];
    for (let i = 1; i < parts.length; i += 2) words.push({ raw: parts[i], norm: normalize(parts[i]), index: i });

    const accept = (entry) => entry && (grammatica || !entry.grammatica);
    const out = [];
    let cursor = 0; // index in parts already emitted
    const emitUpTo = (end) => {
      if (end > cursor) {
        const plain = parts.slice(cursor, end).join("");
        if (plain) out.push({ text: plain });
        cursor = end;
      }
    };

    for (let w = 0; w < words.length; w++) {
      let found = null;
      let span = 1;
      for (const phrase of phrases) {
        const n = phrase.tokens.length;
        if (w + n > words.length || !accept(phrase.entry)) continue;
        let ok = true;
        for (let k = 0; k < n && ok; k++) {
          ok = tokenMatches(phrase.tokens[k], words[w + k].norm);
          // Words of a phrase must be separated by spaces only.
          if (ok && k > 0 && !/^\s+$/.test(parts[words[w + k].index - 1])) ok = false;
        }
        if (ok) {
          found = phrase.entry;
          span = n;
          break;
        }
      }
      if (!found) {
        const entry = matchWord(words[w].norm);
        if (accept(entry)) found = entry;
      }
      if (found) {
        const start = words[w].index;
        const end = words[w + span - 1].index + 1;
        emitUpTo(start);
        out.push({ text: parts.slice(start, end).join(""), entry: found });
        cursor = end;
        w += span - 1;
      }
    }
    emitUpTo(parts.length);
    return out;
  }

  return { segment };
}
