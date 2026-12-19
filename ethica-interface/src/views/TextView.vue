<template>
  <section>
    <div class="page-head">
      <h1>Textus</h1>
      <p class="lede" :lang="prefs.language">
        {{ ui.textusIntro.before }}<span class="term demo">{{ ui.textusIntro.term }}</span>{{ ui.textusIntro.after }}
      </p>
    </div>

    <div class="toolbar" :lang="prefs.language">
      <input v-model="query" type="search" class="search" :placeholder="ui.textusSearch" />
      <button type="button" class="btn" @click="expandAll">{{ ui.expandAll }}</button>
      <button type="button" class="btn" @click="collapseAll">{{ ui.collapseAll }}</button>
      <label class="check"><input v-model="prefs.highlight" type="checkbox" /> {{ ui.glossaryWords }}</label>
      <label class="check" :class="{ disabled: !prefs.highlight }">
        <input v-model="prefs.grammatica" type="checkbox" :disabled="!prefs.highlight" /> {{ ui.functionWords }}
      </label>
      <label class="check">
        {{ ui.language }}
        <select v-model="prefs.language">
          <option v-for="l in LANGUAGES" :key="l.code" :value="l.code">{{ l.name }}</option>
        </select>
      </label>
    </div>

    <div class="legend" role="group" :aria-label="ui.typesLabel">
      <button
        v-for="type in LEGEND"
        :key="type"
        type="button"
        class="chip"
        :class="{ off: hidden.has(type) }"
        :style="{ '--c': TYPES[type].color }"
        :aria-pressed="!hidden.has(type)"
        @click="toggleType(type)"
      >{{ type }}</button>
    </div>

    <nav v-if="text.tree.length" class="pars-nav">
      <a v-for="pars in text.tree" :key="pars.key" :href="'#' + pars.key" @click.prevent="goTo(pars)">
        {{ pars.label }}
      </a>
    </nav>

    <div v-if="text.loading" class="status" :lang="prefs.language"><span class="spinner" /> {{ ui.loading }}</div>
    <div v-else-if="text.error" class="status error" :lang="prefs.language">
      {{ ui.loadError(text.error) }}
      <button type="button" class="btn" @click="loadText">{{ ui.retry }}</button>
    </div>
    <p v-else-if="searching && !matched.size" class="status" :lang="prefs.language">{{ ui.noMatch(query) }}</p>
    <p v-else-if="searching" class="status" :lang="prefs.language">{{ ui.matches(matched.size) }}</p>

    <ul class="tree">
      <tree-node v-for="pars in text.tree" :key="pars.key" :node="pars" />
    </ul>
  </section>
</template>

<script setup>
import { computed, onMounted, provide, reactive, ref, watch } from "vue";
import TreeNode from "@/components/TreeNode.vue";
import { text, loadText, prefs, ui } from "@/state.js";
import { walk } from "@/logic/buildTree.js";
import { normalize } from "@/logic/text.js";
import { TYPES } from "@/logic/types.js";
import { LANGUAGES } from "@/data/glossary.js";

const LEGEND = ["Definitio", "Explicatio", "Axioma", "Postulatum", "Propositio", "Demonstratio",
  "Aliter", "Corollarium", "Scholium", "Lemma", "Caput"];

const expanded = reactive(new Set());
const hidden = reactive(new Set());
const query = ref("");

// Unfold the five parts once the text is there.
watch(
  () => text.tree,
  (tree) => tree.forEach((pars) => expanded.add(pars.key)),
  { immediate: true },
);
onMounted(loadText);

// ── Search: matching nodes and the ancestors leading to them ──
const searching = computed(() => normalize(query.value.trim()).length >= 2);
const search = computed(() => {
  const matched = new Set();
  const path = new Set();
  if (!searching.value) return { matched, path };
  const q = normalize(query.value.trim());
  for (const [node, ancestors] of walk(text.tree)) {
    if (node.type === "Pars" || node.type === "Sectio") continue;
    const haystack = normalize(`${node.label} ${node.paragraphs.join(" ")}`);
    if (haystack.includes(q)) {
      matched.add(node.key);
      ancestors.forEach((a) => path.add(a.key));
    }
  }
  return { matched, path };
});
const matched = computed(() => search.value.matched);

provide("tree", {
  isExpanded: (node) =>
    searching.value ? search.value.path.has(node.key) || search.value.matched.has(node.key) : expanded.has(node.key),
  isVisible: (node) =>
    !hidden.has(node.type) &&
    (!searching.value || search.value.path.has(node.key) || search.value.matched.has(node.key)),
  isMatched: (node) => searching.value && search.value.matched.has(node.key),
  toggle: (node) => {
    if (searching.value) {
      // Leave the search, keeping the passage open where it is.
      const keep = [...search.value.path, node.key];
      query.value = "";
      keep.forEach((k) => expanded.add(k));
      return;
    }
    expanded.has(node.key) ? expanded.delete(node.key) : expanded.add(node.key);
  },
});

function expandAll() {
  for (const [node] of walk(text.tree)) expanded.add(node.key);
}
function collapseAll() {
  expanded.clear();
  text.tree.forEach((pars) => expanded.add(pars.key));
}
function toggleType(type) {
  hidden.has(type) ? hidden.delete(type) : hidden.add(type);
}
function goTo(pars) {
  query.value = "";
  expanded.add(pars.key);
  document.getElementById(pars.key)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
</script>
