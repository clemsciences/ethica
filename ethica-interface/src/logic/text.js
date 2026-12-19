/** Lowercases and folds ligatures and accents, for searching Latin. */
export function normalize(word) {
  return word
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}
