<template>
  <li
    v-if="ctx.isVisible(node)"
    :id="node.key"
    class="node"
    :class="['t-' + node.type, { open: expanded, matched: ctx.isMatched(node) }]"
    :style="{ '--c': color }"
  >
    <div class="row" :class="{ clickable: expandable }" @click="expandable && ctx.toggle(node)">
      <button
        v-if="expandable"
        type="button"
        class="caret"
        :aria-expanded="expanded"
        :aria-label="expanded ? ui.collapse(node.label) : ui.expand(node.label)"
        @click.stop="ctx.toggle(node)"
      >
        <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3 1.5 L7 5 L3 8.5" /></svg>
      </button>
      <span v-else class="caret-spacer" />
      <span class="badge" :title="badgeTitle">{{ node.label }}</span>
      <span v-if="node.subtitle" class="subtitle">{{ titleCase(node.subtitle) }}</span>
      <span v-if="!expanded && visibleChildren.length" class="count">{{ childSummary }}</span>
    </div>

    <div v-if="node.paragraphs.length" class="body" :class="{ folded }" @click="folded && ctx.toggle(node)">
      <latin-text v-for="(p, i) in shownParagraphs" :key="i" :text="p" />
    </div>

    <ul v-if="expanded && visibleChildren.length" class="children">
      <tree-node v-for="child in visibleChildren" :key="child.key" :node="child" />
    </ul>
  </li>
</template>

<script setup>
import { computed, inject } from "vue";
import LatinText from "@/components/LatinText.vue";
import { TYPES, ENUNCIATIONS } from "@/logic/types.js";
import { GLOSSARY } from "@/data/glossary.js";
import { prefs, ui } from "@/state.js";

defineOptions({ name: "TreeNode" });
const props = defineProps({ node: { type: Object, required: true } });
const ctx = inject("tree");

const color = computed(() => (TYPES[props.node.type] || TYPES.Sectio).color);
const expanded = computed(() => ctx.isExpanded(props.node));
const visibleChildren = computed(() => props.node.children.filter((c) => ctx.isVisible(c)));
const isEnunciation = computed(() => ENUNCIATIONS.has(props.node.type));
const expandable = computed(
  () => props.node.children.length > 0 || (!isEnunciation.value && props.node.paragraphs.length > 0),
);
const folded = computed(() => !isEnunciation.value && !expanded.value);
const shownParagraphs = computed(() => (folded.value ? props.node.paragraphs.slice(0, 1) : props.node.paragraphs));

const childSummary = computed(() => {
  const n = visibleChildren.value.length;
  return String(n);
});

const SECTION_LEMMA = {
  Praefatio: "præfatio", Definitiones: "definitio", Axiomata: "axioma", Postulata: "postulatum",
  Propositiones: "propositio", Lemmata: "lemma", Appendix: "appendix",
};
const badgeTitle = computed(() => {
  const lemma = TYPES[props.node.type]?.lemma || SECTION_LEMMA[props.node.kind];
  const entry = lemma && GLOSSARY.find((e) => e.lemma === lemma);
  return entry ? `${entry.lemma} — ${entry.t[prefs.language]}` : props.node.label;
});

const titleCase = (s) => s.charAt(0) + s.slice(1).toLowerCase();
</script>
