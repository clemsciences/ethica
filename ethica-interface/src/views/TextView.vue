<template>
  <section>
    <div class="page-head">
      <h1>Textus</h1>
      <p class="lede">
        The Ethica as Spinoza built it: each part opens with definitions, axioms and postulates,
        from which every proposition is demonstrated. Click a heading to unfold it, a
        <span class="term demo">dotted word</span> for its translation.
      </p>
    </div>

    <div class="toolbar">
      <input v-model="query" type="search" class="search" placeholder="Quaere… (e.g. conatus, Propositio VII)" />
      <button type="button" class="btn" @click="expandAll">Expand all</button>
      <button type="button" class="btn" @click="collapseAll">Collapse all</button>
      <label class="check"><input v-model="prefs.highlight" type="checkbox" /> Glossary words</label>
      <label class="check" :class="{ disabled: !prefs.highlight }">
        <input v-model="prefs.grammatica" type="checkbox" :disabled="!prefs.highlight" /> Function words
      </label>
      <label class="check">
        Language
        <select v-model="prefs.language">
          <option v-for="l in LANGUAGES" :key="l.code" :value="l.code">{{ l.name }}</option>
        </select>
      </label>
    </div>

    <div class="legend" role="group" aria-label="Show or hide node types">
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

    <div v-if="text.loading" class="status"><span class="spinner" /> Loading the text…</div>
    <div v-else-if="text.error" class="status error">
      The text could not be loaded ({{ text.error }}).
      <button type="button" class="btn" @click="loadText">Retry</button>
    </div>
    <p v-else-if="searching && !matched.size" class="status">Nothing matches “{{ query }}”.</p>
    <p v-else-if="searching" class="status">{{ matched.size }} passages match.</p>

    <ul class="tree">
      <tree-node v-for="pars in text.tree" :key="pars.key" :node="pars" />
    </ul>
  </section>
</template>

<script setup>
import { computed, onMounted, provide, reactive, ref, watch } from "vue";
import TreeNode from "@/components/TreeNode.vue";
import { text, loadText, prefs } from "@/state.js";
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
