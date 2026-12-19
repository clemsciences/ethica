import { computed, reactive, watch } from "vue";
import axios from "axios";
import { buildTree } from "@/logic/buildTree.js";
import { GLOSSARY } from "@/data/glossary.js";
import { createMatcher } from "@/logic/glossaryMatcher.js";
import { PAGE_TEXTS } from "@/data/pageTexts.js";

const saved = JSON.parse(localStorage.getItem("ethica-prefs") || "{}");

/** Reader preferences, kept between visits. */
export const prefs = reactive({
  language: saved.language || "en",
  grammatica: saved.grammatica ?? false,
  highlight: saved.highlight ?? true,
});
watch(prefs, () => localStorage.setItem("ethica-prefs", JSON.stringify(prefs)), { deep: true });

/** Interface texts in the selected language. */
export const ui = computed(() => PAGE_TEXTS[prefs.language] || PAGE_TEXTS.en);

/** The open glossary card: { entry, x, y } or null. */
export const gloss = reactive({ open: null });

export const matcher = createMatcher(GLOSSARY);

/** The text, loaded once. */
export const text = reactive({ tree: [], loading: false, error: null });

export async function loadText() {
  if (text.tree.length || text.loading) return;
  text.loading = true;
  text.error = null;
  try {
    const response = await axios.get("/load/text");
    text.tree = buildTree(response.data.content);
  } catch (error) {
    text.error = error.message || String(error);
  } finally {
    text.loading = false;
  }
}
